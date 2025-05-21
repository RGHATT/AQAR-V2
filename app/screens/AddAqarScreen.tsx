import {
  View,
  ScrollView,
  Text,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import RadioButton from "../components/Input/RadioButton";
import * as React from "react";
import tailwind from "twrnc";
import ImagePickerButton from "../components/Input/ImagePickerButton";
import CustomInput from "../components/Input/CustomInput";
import CustomButton from "../components/Input/CustomButton";
import SelectList from "../components/react-native-dropdown-select-list/components/SelectList";
import CustomToggle from "../components/Input/CustomToggle";
import {
  districtData,
  governorateData,
  municipalityData,
  propertyCategories,
} from "../components/constants";
import MapChooseLocation from "../components/Map/MapChooseLocation";
import MapView, { Marker, PROVIDER_GOOGLE } from "react-native-maps";

import { PropertyData, User } from "../context/types";
import { useSelector } from "react-redux";
import { addPropertyData } from "../context/actions/propertiesActions";
import AlertModal from "../components/Display/AlertModal";
import { useTheme } from "../context/themeContext";
import i18n from "../i18n/I18n";

// Mock reverse geocoding function (replace with actual API call)
const reverseGeocode = async (latitude: number, longitude: number) => {
  // This is a placeholder. Use Google Maps Geocoding API or similar.
  // For demo, we'll search the provided data to find the closest match.
  let selectedGovernorate = "";
  let selectedMunicipality = "";
  let selectedDistrict = "";

  // Find closest governorate
  let minDistance = Infinity;
  for (const gov of governorateData) {
    const distance = Math.sqrt(
      Math.pow(gov.latitude - latitude, 2) +
        Math.pow(gov.longitude - longitude, 2)
    );
    if (distance < minDistance) {
      minDistance = distance;
      selectedGovernorate = gov.name;
    }
  }

  // Find closest municipality within the governorate
  if (selectedGovernorate && municipalityData[selectedGovernorate]) {
    minDistance = Infinity;
    for (const mun of municipalityData[selectedGovernorate]) {
      const distance = Math.sqrt(
        Math.pow(mun.latitude - latitude, 2) +
          Math.pow(mun.longitude - longitude, 2)
      );
      if (distance < minDistance) {
        minDistance = distance;
        selectedMunicipality = mun.name;
      }
    }
  }

  // Find closest district within the municipality
  if (selectedMunicipality && districtData[selectedMunicipality]) {
    minDistance = Infinity;
    for (const dist of districtData[selectedMunicipality]) {
      const distance = Math.sqrt(
        Math.pow(dist.latitude - latitude, 2) +
          Math.pow(dist.longitude - longitude, 2)
      );
      if (distance < minDistance) {
        minDistance = distance;
        selectedDistrict = dist.name;
      }
    }
  }

  return { selectedGovernorate, selectedMunicipality, selectedDistrict };
};

const AddAqarScreen = () => {
  const userData = useSelector((state: any) => state.auth).user as User;
  const initialDataState = {
    id: "0",
    images: [],
    category: "",
    coordinates: { latitude: 0, longitude: 0 },
    governorate: "",
    municipality: "",
    district: "",
    title: "",
    description: "",
    address: "",
    price: 0,
    area: 0,
    pieces: 0,
    floors: 0,
    garage: false,
    furnished: false,
    approved: false,
    pending: true,
    ownerID: userData?.id,
  };
  const [data, setData] = React.useState<PropertyData>(initialDataState);
  const [alertVisible, setAlertVisible] = React.useState(false);
  const [errorMessage, setErrorMessage] = React.useState("");
  const { theme } = useTheme();
  const [isLoading, setIsLoading] = React.useState(false);
  const [chooseLocationVisible, setChooseLocationVisible] =
    React.useState(false);
  const [locationMode, setLocationMode] = React.useState<"dropdown" | "map">(
    "dropdown"
  );

  // Map region state to control zoom and center
  const [mapRegion, setMapRegion] = React.useState({
    latitude: 36.8065, // Default to Tunis
    longitude: 10.1815,
    latitudeDelta: 0.5,
    longitudeDelta: 0.5,
  });

  // Update map when dropdown selections change
  React.useEffect(() => {
    if (locationMode === "dropdown" && data.governorate) {
      let latitude = 36.8065;
      let longitude = 10.1815;
      let latitudeDelta = 0.5;
      let longitudeDelta = 0.5;

      // Try district first
      if (data.district && districtData[data.municipality]) {
        const district = districtData[data.municipality].find(
          (d: any) => d.name === data.district
        );
        if (district) {
          latitude = district.latitude;
          longitude = district.longitude;
          latitudeDelta = 0.01; // Tighter zoom for district
          longitudeDelta = 0.01;
        }
      }
      // Then municipality
      else if (data.municipality && municipalityData[data.governorate]) {
        const municipality = municipalityData[data.governorate].find(
          (m: any) => m.name === data.municipality
        );
        if (municipality) {
          latitude = municipality.latitude;
          longitude = municipality.longitude;
          latitudeDelta = 0.05; // Medium zoom for municipality
          longitudeDelta = 0.05;
        }
      }
      // Fallback to governorate
      else {
        const governorate = governorateData.find(
          (g: any) => g.name === data.governorate
        );
        if (governorate) {
          latitude = governorate.latitude;
          longitude = governorate.longitude;
          latitudeDelta = 0.5; // Broad zoom for governorate
          longitudeDelta = 0.5;
        }
      }

      setMapRegion({ latitude, longitude, latitudeDelta, longitudeDelta });
      setData((prev) => ({
        ...prev,
        coordinates: { latitude, longitude },
      }));
    }
  }, [data.governorate, data.municipality, data.district, locationMode]);

  function validateData(data: PropertyData) {
    if (data.images.length < 2) {
      setErrorMessage(i18n.t("you need to select two or more images!"));
      return false;
    }
    if (data.category.trim() === "") {
      setErrorMessage(i18n.t("you need to select a category for your AD"));
      return false;
    }
    if (data.governorate.trim() === "") {
      setErrorMessage(i18n.t("you need to select a governorate for your AD"));
      return false;
    }
    if (data.municipality.trim() === "") {
      setErrorMessage(i18n.t("you need to select a municipality for your AD"));
      return false;
    }
    if (data.district.trim() === "") {
      setErrorMessage(i18n.t("you need to select a district for your AD"));
      return false;
    }
    if (data.coordinates.latitude === 0) {
      setErrorMessage(i18n.t("you need to select a location for your AD"));
      return false;
    }
    if (data.title.trim() === "") {
      setErrorMessage(i18n.t("you need to enter a title for your AD"));
      return false;
    }
    if (data.price === 0) {
      setErrorMessage(i18n.t("you need to enter a price for your AD"));
      return false;
    }
    if (data.area === 0) {
      setErrorMessage(i18n.t("you need to enter the area of your AD"));
      return false;
    }
    if (
      data.pieces === 0 &&
      propertyCategories.find((cat) => cat.value === data.category)?.type === 1
    ) {
      setErrorMessage(i18n.t("you need to enter the pieces for your AD"));
      return false;
    }
    // if (data.floors === 0) {
    //   setErrorMessage(i18n.t("you need to enter the floors for your AD"));
    //   return false;
    // }
    return true;
  }

  async function handleAddProperty() {
    if (!validateData(data)) return;
    setIsLoading(true);
    try {
      await addPropertyData(data);
      setData(initialDataState);
      setAlertVisible(true);
    } catch (error) {
      console.log(error);
      setErrorMessage(i18n.t("failed to add property"));
    }
    setIsLoading(false);
  }

  // Handle map pin selection
  const handleMapLocationSelect = async (coordinates: {
    latitude: number;
    longitude: number;
  }) => {
    setData((prev) => ({ ...prev, coordinates }));
    setMapRegion({
      latitude: coordinates.latitude,
      longitude: coordinates.longitude,
      latitudeDelta: 0.01,
      longitudeDelta: 0.01,
    });

    if (locationMode === "map") {
      try {
        const { selectedGovernorate, selectedMunicipality, selectedDistrict } =
          await reverseGeocode(coordinates.latitude, coordinates.longitude);
        setData((prev) => ({
          ...prev,
          governorate: selectedGovernorate,
          municipality: selectedMunicipality,
          district: selectedDistrict,
        }));
      } catch (error) {
        console.log("Reverse geocoding failed:", error);
        setErrorMessage(i18n.t("could not determine location details"));
      }
    }

    setChooseLocationVisible(false);
  };

  if (isLoading) {
    return (
      <View
        style={tailwind`flex-1 flex-col w-full h-full justify-center items-center bg-[${theme.background}]`}
      >
        <ActivityIndicator size={50} />
      </View>
    );
  }

  return (
    <View>
      <AlertModal
        OnSubmit={() => setAlertVisible(false)}
        titleText={i18n.t("property post was submited for admin review")}
        modalVisible={alertVisible}
      />
      <MapChooseLocation
        setModalVisible={setChooseLocationVisible}
        setSelectedCoordinate={handleMapLocationSelect}
        modalVisible={chooseLocationVisible}
      />
      <ScrollView>
        <View
          style={tailwind`flex-1 flex-col w-full items-center bg-[${theme.background}]`}
        >
          {/* Image Pickers */}
          <View
            style={tailwind`flex-1 flex-row justify-around mt-8 flex-wrap w-full bg-[${theme.background}]`}
          >
            {[...Array(6)].map((_, index) => (
              <ImagePickerButton
                key={index}
                index={index}
                selectedImagesSrc={data.images}
                setSelectedImagesSrc={(val) => {
                  setData((prev) => ({ ...prev, images: val }));
                }}
              />
            ))}
          </View>

          {/* Category Selection */}
          <View style={tailwind`px-3 my-2 w-full`}>
            <Text style={tailwind`text-[${theme.text}] font-bold text-xl`}>
              {i18n.t("select category") + ":"}
            </Text>
          </View>
          <RadioButton
            selectedOption={data.category}
            setSelected={(val) =>
              setData((prev) => ({ ...prev, category: val }))
            }
            options={propertyCategories}
            color={"#4CBB17"}
          />

          {/* Location Mode Selection */}
          <View style={tailwind`px-3 my-2 w-full`}>
            <Text style={tailwind`text-[${theme.text}] font-bold text-xl`}>
              {i18n.t("select location method") + ":"}
            </Text>
          </View>
          <RadioButton
            selectedOption={locationMode}
            setSelected={(val: string) => {
              setLocationMode(val as "dropdown" | "map"); // Type assertion
              // Reset location data when switching modes
              setData((prev) => ({
                ...prev,
                governorate: "",
                municipality: "",
                district: "",
                coordinates: { latitude: 0, longitude: 0 },
              }));
              setMapRegion({
                latitude: 36.8065,
                longitude: 10.1815,
                latitudeDelta: 0.5,
                longitudeDelta: 0.5,
              });
            }}
            options={[
              { label: "select from dropdown", value: "dropdown" },
              { label: "pick on map", value: "map" },
            ]}
            color={"#4CBB17"}
          />

          {/* Dropdowns for Location (shown only in dropdown mode) */}
          {locationMode === "dropdown" && (
            <>
              <View
                style={tailwind`flex flex-row my-2 justify-center w-10/12 items-center`}
              >
                {i18n.locale === "en" && (
                  <Text
                    style={tailwind`w-28 text-[${theme.text}] font-bold text-base`}
                  >
                    {i18n.t("governorate")}
                  </Text>
                )}
                <View style={tailwind`w-40`}>
                  <SelectList
                    placeholder="select option"
                    dropdownTextStyles={tailwind`text-[${theme.text}]`}
                    inputStyles={tailwind`text-[${theme.text}]`}
                    boxStyles={tailwind`${
                      theme.dark ? "" : "bg-white"
                    } border-white`}
                    setSelected={(val: string) => {
                      setData((prev) => ({
                        ...prev,
                        governorate: val,
                        municipality: "",
                        district: "",
                      }));
                    }}
                    data={governorateData.map((g) => ({
                      key: g.name,
                      value: g.name,
                    }))}
                    maxHeight={150}
                    save="value"
                    dropdownShown={false}
                  />
                </View>
                {i18n.locale === "ar" && (
                  <Text
                    style={tailwind`w-30 text-[${theme.text}] text-center font-bold text-base`}
                  >
                    {i18n.t("governorate")}
                  </Text>
                )}
              </View>

              <View
                style={tailwind`flex flex-row my-2 justify-center w-10/12 items-center`}
              >
                {i18n.locale === "en" && (
                  <Text
                    style={tailwind`w-28 text-[${theme.text}] font-bold text-base`}
                  >
                    {i18n.t("municipality")}
                  </Text>
                )}
                <View style={tailwind`w-40`}>
                  <SelectList
                    defaultOption={
                      data.municipality
                        ? { key: data.municipality, value: data.municipality }
                        : { key: "", value: "" }
                    }
                    placeholder="select option"
                    dropdownTextStyles={tailwind`text-[${theme.text}]`}
                    inputStyles={tailwind`text-[${theme.text}]`}
                    boxStyles={tailwind`${
                      theme.dark ? "" : "bg-white"
                    } border-white`}
                    disabled={!data.governorate}
                    setSelected={(val: string) => {
                      setData((prev) => ({
                        ...prev,
                        municipality: val,
                        district: "",
                      }));
                    }}
                    data={
                      data.governorate && municipalityData[data.governorate]
                        ? municipalityData[data.governorate].map((m: any) => ({
                            key: m.name,
                            value: m.name,
                          }))
                        : []
                    }
                    maxHeight={150}
                    save="value"
                    dropdownShown={false}
                  />
                </View>
                {i18n.locale === "ar" && (
                  <Text
                    style={tailwind`w-30 text-[${theme.text}] text-center font-bold text-base`}
                  >
                    {i18n.t("municipality")}
                  </Text>
                )}
              </View>

              <View
                style={tailwind`flex flex-row my-2 justify-center w-10/12 items-center`}
              >
                {i18n.locale === "en" && (
                  <Text
                    style={tailwind`w-28 text-[${theme.text}] font-bold text-base`}
                  >
                    {i18n.t("district")}
                  </Text>
                )}
                <View style={tailwind`w-40`}>
                  <SelectList
                    placeholder="select option"
                    defaultOption={
                      data.district
                        ? { key: data.district, value: data.district }
                        : { key: "", value: "" }
                    }
                    dropdownTextStyles={tailwind`text-[${theme.text}]`}
                    inputStyles={tailwind`text-[${theme.text}]`}
                    boxStyles={tailwind`${
                      theme.dark ? "" : "bg-white"
                    } border-white`}
                    disabled={!data.municipality}
                    setSelected={(val: string) => {
                      setData((prev) => ({ ...prev, district: val }));
                    }}
                    data={
                      data.municipality && districtData[data.municipality]
                        ? districtData[data.municipality].map((d: any) => ({
                            key: d.name,
                            value: d.name,
                          }))
                        : []
                    }
                    maxHeight={150}
                    save="value"
                    dropdownShown={false}
                  />
                </View>
                {i18n.locale === "ar" && (
                  <Text
                    style={tailwind`w-30 text-[${theme.text}] text-center font-bold text-base`}
                  >
                    {i18n.t("district")}
                  </Text>
                )}
              </View>
            </>
          )}

          {/* Map Display */}
          <View style={tailwind`flex-col items-center w-10/12 mt-3`}>
            <TouchableOpacity
              disabled={false}
              activeOpacity={0.9}
              style={tailwind`rounded-md flex flex-col items-center justify-center w-6/12 h-13 bg-[#4CBB17]`}
              onPress={() => setChooseLocationVisible(true)}
            >
              <Text
                style={tailwind`text-center p-1 text-sm text-white font-bold`}
              >
                {data.coordinates.latitude === 0
                  ? i18n.t("choose location on map")
                  : i18n.t("choose another location on map")}
              </Text>
            </TouchableOpacity>
            <View
              style={tailwind`w-full bg-black mt-2 h-50 overflow-hidden rounded-2xl`}
            >
              <MapView
                scrollEnabled={false}
                style={tailwind`w-full h-full`}
                provider={PROVIDER_GOOGLE}
                moveOnMarkerPress={false}
                toolbarEnabled={false}
                zoomEnabled={false}
                region={mapRegion}
              >
                {data.coordinates.latitude !== 0 && (
                  <Marker key={0} coordinate={data.coordinates} />
                )}
              </MapView>
            </View>
          </View>

          {/* Property Details Inputs */}
          <View style={tailwind`flex-1 items-center w-full`}>
            <CustomInput
              secureTextEntry={false}
              keyboardType="default"
              isIncorrect={false}
              value={data.title}
              OnChangeText={(text) =>
                setData((prev) => ({ ...prev, title: text }))
              }
              placeholder={i18n.t("title")}
              label={i18n.t("title")}
            />
            <CustomInput
              secureTextEntry={false}
              keyboardType="default"
              isIncorrect={false}
              value={data.description}
              OnChangeText={(text) =>
                setData((prev) => ({ ...prev, description: text }))
              }
              placeholder={i18n.t("description")}
              label={i18n.t("description")}
              multiline={true} // Enable multiline for description
            />
            <CustomInput
              secureTextEntry={false}
              keyboardType="numeric"
              isIncorrect={false}
              value={data.price.toString()}
              OnChangeText={(text) => {
                const value = Number.isNaN(parseInt(text)) ? 0 : parseInt(text);
                setData((prev) => ({ ...prev, price: value }));
              }}
              placeholder={i18n.t("price")}
              label={i18n.t("price")}
            />
            <CustomInput
              secureTextEntry={false}
              keyboardType="numeric"
              isIncorrect={false}
              value={data.area.toString()}
              OnChangeText={(text) => {
                const value = Number.isNaN(parseInt(text)) ? 0 : parseInt(text);
                setData((prev) => ({ ...prev, area: value }));
              }}
              placeholder={i18n.t("area")}
              label={i18n.t("area")}
            />
            {/* Conditionally render pieces and floors inputs only for type 1 */}
            {propertyCategories.find((cat) => cat.value === data.category)
              ?.type === 1 && (
              <>
                <CustomInput
                  secureTextEntry={false}
                  keyboardType="numeric"
                  isIncorrect={false}
                  value={data.pieces.toString()}
                  OnChangeText={(text) => {
                    const value = Number.isNaN(parseInt(text))
                      ? 0
                      : parseInt(text);
                    setData((prev) => ({ ...prev, pieces: value }));
                  }}
                  placeholder={i18n.t("pieces")}
                  label={i18n.t("pieces")}
                />
                <CustomInput
                  secureTextEntry={false}
                  keyboardType="numeric"
                  isIncorrect={false}
                  value={data.floors.toString()}
                  OnChangeText={(text) => {
                    const value = Number.isNaN(parseInt(text))
                      ? 0
                      : parseInt(text);
                    setData((prev) => ({ ...prev, floors: value }));
                  }}
                  placeholder={i18n.t("floors")}
                  label={i18n.t("floors")}
                />
              </>
            )}

            <View
              style={tailwind`flex flex-row justify-center items-center w-10/12`}
            >
              <CustomToggle
                title={i18n.t("garage")}
                optionOne={i18n.t("yes")}
                optionTwo={i18n.t("no")}
                currentValue={data.garage}
                setValue={(val) =>
                  setData((prev) => ({ ...prev, garage: val }))
                }
              />
              <CustomToggle
                title={i18n.t("furnished")}
                optionOne={i18n.t("yes")}
                optionTwo={i18n.t("no")}
                currentValue={data.furnished}
                setValue={(val) =>
                  setData((prev) => ({ ...prev, furnished: val }))
                }
              />
            </View>

            {errorMessage !== "" && (
              <Text style={tailwind`mt-2 font-bold text-lg text-[#FF5733]`}>
                {errorMessage}
              </Text>
            )}

            <CustomButton
              disabled={isLoading}
              title={i18n.t("add property")}
              color="#4CBB17"
              onPress={handleAddProperty}
            />

            <View style={tailwind`h-4`} />
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default AddAqarScreen;

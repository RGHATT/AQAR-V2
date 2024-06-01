import {
  View,
  ScrollView,
  Text,
  Image,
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
import { darkMapStyle, lightMapStyle } from "../components/Map/mapStyles";
import { GoogleMap, OverlayView } from "@react-google-maps/api";

const AddAqarScreen = () => {
  const userData = useSelector((state: any) => state.auth).user as User;
  const intialDataState = {
    id: "0",
    images: [],
    category: "",
    coordinates: { latitude: 0, longitude: 0 },
    governorate: "",
    municipality: "",
    district: "",
    address: "",
    title: "",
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
  const [data, setData] = React.useState<PropertyData>(intialDataState);

  const [alertVisible, setAlertVisible] = React.useState(false);
  const [errorMessage, setErrorMessage] = React.useState("");
  const { theme } = useTheme();
  const [isLoading, setIsLoading] = React.useState(false);
  const [chooseLocationVisible, setChooseLocationVisible] =
    React.useState(false);
  React.useEffect(() => {
    console.log(data);
  }, [data]);
  const mapStyle = theme.dark ? darkMapStyle : lightMapStyle;

  function validateData(data: PropertyData) {
    if (data.images.length < 2) {
      setErrorMessage(i18n.t("you need to select two or more images!"));
      return false;
    }
    if (data.category.length < 2) {
      setErrorMessage(i18n.t("you need to select a category for your AD"));
      return false;
    }
    if (data.governorate.length < 2) {
      setErrorMessage(i18n.t("you need to select a governorate for your AD"));
      return false;
    }
    if (data.municipality.length < 2) {
      setErrorMessage(i18n.t("you need to select a municipality for your AD"));
      return false;
    }
    if (data.district.length < 2) {
      setErrorMessage(i18n.t("you need to select a district for your AD"));
      return false;
    }
    if (data.coordinates.latitude == 0) {
      setErrorMessage(i18n.t("you need to select a location for your AD"));
      return false;
    }
    if (data.title.length < 2) {
      setErrorMessage(i18n.t("you need to enter a title for your AD"));
      return false;
    }
    if (data.address.length < 2) {
      setErrorMessage(i18n.t("you need to enter an address for your AD"));
      return false;
    }
    if (data.address.length > 40) {
      setErrorMessage(i18n.t("this address is too long"));
      return false;
    }
    if (data.price == 0) {
      setErrorMessage(i18n.t("you need to enter a price for your AD"));
      return false;
    }
    if (data.area == 0) {
      setErrorMessage(i18n.t("you need to enter the area of your AD"));
      return false;
    }
    if (data.pieces == 0) {
      setErrorMessage(i18n.t("you need to enter the pieces for your AD"));
      return false;
    }
    if (data.floors == 0) {
      setErrorMessage(i18n.t("you need to enter the floors for your AD"));
      return false;
    }

    return true;
  }

  async function handleAddProperty() {
    if (!validateData(data)) return;

    setIsLoading(true);
    try {
      await addPropertyData(data);
    } catch (error) {
      console.log(error);
    }
    // console.log("done...");
    setData(intialDataState);
    setIsLoading(false);
    setAlertVisible(true);
  }

  if (isLoading) {
    return (
      <View
        style={tailwind`flex-1 flex-col w-full h-full justify-center items-center bg-[${theme.background}] `}
      >
        <ActivityIndicator size={50} />
      </View>
    );
  }

  return (
    <View style={tailwind`w-full h-full bg-[${theme.background}]`}>
      <AlertModal
        OnSubmit={() => setAlertVisible(false)}
        titleText={i18n.t("property post was submited for admin review")}
        modalVisible={alertVisible}
      />
      <MapChooseLocation
        setModalVisible={setChooseLocationVisible}
        setSelectedCoordinate={(val) => {
          const { coordinates, ...restData } = data;
          setData({ coordinates: val, ...restData });
        }}
        modalVisible={chooseLocationVisible}
      />
      <ScrollView>
        <View
          style={tailwind`flex-1 flex-col w-full items-center  bg-[${theme.background}] `}
        >
          <View
            style={tailwind`flex-1 flex-row justify-around mt-8 flex-wrap w-full bg-[${theme.background}]`}
          >
            <ImagePickerButton
              index={0}
              selectedImagesSrc={data.images}
              setSelectedImagesSrc={(val) => {
                const { images, ...restData } = data;
                setData({ images: val, ...restData });
              }}
            />
            <ImagePickerButton
              index={1}
              selectedImagesSrc={data.images}
              setSelectedImagesSrc={(val) => {
                const { images, ...restData } = data;
                setData({ images: val, ...restData });
              }}
            />
            <ImagePickerButton
              index={2}
              selectedImagesSrc={data.images}
              setSelectedImagesSrc={(val) => {
                const { images, ...restData } = data;
                setData({ images: val, ...restData });
              }}
            />
            <ImagePickerButton
              index={3}
              selectedImagesSrc={data.images}
              setSelectedImagesSrc={(val) => {
                const { images, ...restData } = data;
                setData({ images: val, ...restData });
              }}
            />
            <ImagePickerButton
              index={4}
              selectedImagesSrc={data.images}
              setSelectedImagesSrc={(val) => {
                const { images, ...restData } = data;
                setData({ images: val, ...restData });
              }}
            />
            <ImagePickerButton
              index={5}
              selectedImagesSrc={data.images}
              setSelectedImagesSrc={(val) => {
                const { images, ...restData } = data;
                setData({ images: val, ...restData });
              }}
            />
          </View>
          <View style={tailwind`px-3 my-2 w-full`}>
            <Text style={tailwind`text-[${theme.text}] font-bold text-xl`}>
              {i18n.t("select category") + ":"}
            </Text>
            <ScrollView
              horizontal
              contentContainerStyle={tailwind` flex-row justify-center items-center`}
              showsHorizontalScrollIndicator={false}
              style={tailwind``}
            >
              <RadioButton
                selectedOption={data.category}
                setSelected={(val) => {
                  const { category, ...restData } = data;
                  setData({ category: val, ...restData });
                }}
                options={propertyCategories}
                color={"#4CBB17"}
              />
            </ScrollView>
          </View>

          <View
            style={tailwind`flex flex-row my-2 justify-center w-10/12 items-center`}
          >
            {i18n.locale == "en" ? (
              <Text
                style={tailwind`w-28 text-[${theme.text}] font-bold text-base`}
              >
                {i18n.t("governorate")}
              </Text>
            ) : (
              ""
            )}
            <View style={tailwind` w-40`}>
              <SelectList
                placeholder="select option"
                dropdownTextStyles={tailwind`text-[${theme.text}]`}
                inputStyles={tailwind`text-[${theme.text}]`}
                boxStyles={tailwind`${
                  theme.dark ? "" : "bg-white"
                } border-white`}
                setSelected={(val: string) => {
                  const { governorate, ...restData } = data;
                  setData({ governorate: val, ...restData });
                }}
                data={governorateData}
                maxHeight={150}
                save="value"
                dropdownShown={false}
              />
            </View>
            {i18n.locale == "ar" ? (
              <Text
                style={tailwind`w-30 text-[${theme.text}] text-center font-bold text-base`}
              >
                {i18n.t("governorate")}
              </Text>
            ) : (
              ""
            )}
          </View>
          <View
            style={tailwind`flex flex-row my-2 justify-center w-10/12 items-center`}
          >
            {i18n.locale == "en" ? (
              <Text
                style={tailwind`w-28 text-[${theme.text}] font-bold text-base`}
              >
                {i18n.t("municipality")}
              </Text>
            ) : (
              ""
            )}
            <View style={tailwind` w-40`}>
              <SelectList
                placeholder="select option"
                dropdownTextStyles={tailwind`text-[${theme.text}]`}
                inputStyles={tailwind`text-[${theme.text}]`}
                boxStyles={tailwind`${
                  theme.dark ? "" : "bg-white"
                } border-white`}
                disabled={data.governorate == ""}
                maxHeight={150}
                setSelected={(val: string) => {
                  const { municipality, ...restData } = data;
                  setData({ municipality: val, ...restData });
                }}
                //  data={municipalityData}
                save="value"
                data={municipalityData[data.governorate]}
                dropdownShown={false}
              />
            </View>
            {i18n.locale == "ar" ? (
              <Text
                style={tailwind`w-30 text-[${theme.text}] text-center font-bold text-base`}
              >
                {i18n.t("municipality")}
              </Text>
            ) : (
              ""
            )}
          </View>
          <View
            style={tailwind`flex flex-row my-2  justify-center w-10/12 items-center`}
          >
            {i18n.locale == "en" ? (
              <Text
                style={tailwind`w-28 text-[${theme.text}] font-bold text-base`}
              >
                {i18n.t("district")}
              </Text>
            ) : (
              ""
            )}
            <View style={tailwind` w-40`}>
              <SelectList
                placeholder="select option"
                dropdownTextStyles={tailwind`text-[${theme.text}]`}
                inputStyles={tailwind`text-[${theme.text}]`}
                boxStyles={tailwind`${
                  theme.dark ? "" : "bg-white"
                } border-white`}
                disabled={data.municipality == ""}
                setSelected={(val: string) => {
                  const { district, ...restData } = data;
                  setData({ district: val, ...restData });
                }}
                data={districtData[data.municipality]}
                save="value"
              />
            </View>
            {i18n.locale == "ar" ? (
              <Text
                style={tailwind`w-30 text-[${theme.text}] text-center font-bold text-base`}
              >
                {i18n.t("district")}
              </Text>
            ) : (
              ""
            )}
          </View>
          {data.coordinates.latitude === 0 ? (
            <CustomButton
              title={i18n.t("choose location on map")}
              color="#4CBB17"
              onPress={() => {
                setChooseLocationVisible(true);
              }}
              disabled={false}
            />
          ) : (
            <View style={tailwind`flex-col items-center w-10/12 mt-3`}>
              <TouchableOpacity
                disabled={false}
                activeOpacity={0.9}
                style={tailwind`rounded-md flex flex-col items-center justify-center  w-6/12 h-13 bg-[#4CBB17]`}
                accessibilityLabel="Learn more about this purple button"
                onPress={() => {
                  setChooseLocationVisible(true);
                }}
              >
                <Text
                  style={tailwind`text-center p-1 text-sm text-white font-bold`}
                >
                  {i18n.t("choose another location on map")}
                </Text>
              </TouchableOpacity>
              <View
                style={tailwind`w-10/12 bg-black mt-2 h-70 overflow-hidden rounded-2xl `}
              >
                <GoogleMap
                  options={{
                    styles: mapStyle,
                    mapTypeId: "roadmap",
                    disableDefaultUI: true, // Disable all default UI
                    mapTypeControl: false, // Hide map type control (satellite/street view)
                    zoomControl: false, // Hide zoom controls
                    fullscreenControl: false, // Hide fullscreen control
                    streetViewControl: false, // Hide street view control
                    draggable: false, // Disable map dragging
                    scrollwheel: false, // Disable scroll to zoom
                    disableDoubleClickZoom: true, // Disable double click to zoom
                  }}
                  mapContainerStyle={{ width: "100%", height: "100%" }}
                  zoom={12}
                  center={{
                    lat: data.coordinates.latitude,
                    lng: data.coordinates.longitude,
                  }}
                >
                  <OverlayView
                    key={0}
                    position={{
                      lat: data.coordinates!.latitude,
                      lng: data.coordinates!.longitude,
                    }}
                    mapPaneName={OverlayView.MAP_PANE}
                    getPixelPositionOffset={(width, height) => ({
                      x: -(width / 2),
                      y: -height / 2, // Adjust the Y offset if needed
                    })}
                  >
                    <View
                      style={tailwind`flex-col justify-center items-center aspect-1 h-8`}
                    >
                      <Image
                        source={require("../../assets/placeholder.png")}
                        style={tailwind`w-8 h-8`}
                      />
                    </View>
                  </OverlayView>
                </GoogleMap>
              </View>
            </View>
          )}

          <View style={tailwind`flex-1 items-center w-full`}>
            <CustomInput
              secureTextEntry={false}
              keyboardType="default"
              isIncorrect={false}
              value={data.title}
              OnChangeText={(text) => {
                const { title, ...restData } = data;
                setData({ title: text, ...restData });
              }}
              placeholder={i18n.t("title")}
              label={i18n.t("title")}
            />
            <CustomInput
              secureTextEntry={false}
              keyboardType="default"
              isIncorrect={false}
              value={data.address}
              OnChangeText={(text) => {
                const { address, ...restData } = data;
                setData({ address: text, ...restData });
              }}
              placeholder={i18n.t("location")}
              label={i18n.t("aqar location")}
            />
            <CustomInput
              secureTextEntry={false}
              keyboardType="numeric"
              isIncorrect={false}
              value={data.price}
              OnChangeText={(text) => {
                if (Number.isNaN(parseInt(text))) text = "0";

                const { price, ...restData } = data;
                setData({ price: parseInt(text), ...restData });
              }}
              placeholder={i18n.t("price")}
              label={i18n.t("price")}
            />
            <CustomInput
              secureTextEntry={false}
              keyboardType="numeric"
              isIncorrect={false}
              value={data.area}
              OnChangeText={(text) => {
                if (Number.isNaN(parseInt(text))) text = "0";

                const { area, ...restData } = data;
                setData({ area: parseInt(text), ...restData });
              }}
              placeholder={i18n.t("area")}
              label={i18n.t("area")}
            />
            <CustomInput
              secureTextEntry={false}
              keyboardType="numeric"
              isIncorrect={false}
              value={data.pieces}
              OnChangeText={(text) => {
                if (Number.isNaN(parseInt(text))) text = "0";

                const { pieces, ...restData } = data;
                setData({ pieces: parseInt(text), ...restData });
              }}
              placeholder={i18n.t("pieces")}
              label={i18n.t("pieces")}
            />
            <CustomInput
              secureTextEntry={false}
              keyboardType="numeric"
              isIncorrect={false}
              value={data.floors}
              OnChangeText={(text) => {
                if (Number.isNaN(parseInt(text))) text = "0";
                const { floors, ...restData } = data;
                setData({ floors: parseInt(text), ...restData });
              }}
              placeholder={i18n.t("floors")}
              label={i18n.t("floors")}
            />

            <View
              style={tailwind`flex flex-row justify-center items-center w-10/12`}
            >
              <CustomToggle
                title={i18n.t("garage")}
                optionOne={i18n.t("yes")}
                optionTwo={i18n.t("no")}
                currentValue={data.garage}
                setValue={(val) => {
                  const { garage, ...restData } = data;
                  setData({ garage: val, ...restData });
                }}
              />
              <CustomToggle
                title={i18n.t("furnished")}
                optionOne={i18n.t("yes")}
                optionTwo={i18n.t("no")}
                currentValue={data.furnished}
                setValue={(val) => {
                  const { furnished, ...restData } = data;
                  setData({ furnished: val, ...restData });
                }}
              />
            </View>
            <View style={tailwind`flex flex-row items-center w-10/12`}></View>
            {errorMessage == "" ? (
              ""
            ) : (
              <Text style={tailwind`mt-2 font-bold text-lg text-[#FF5733]`}>
                {errorMessage}
              </Text>
            )}
            <CustomButton
              disabled={isLoading}
              title={i18n.t("add property")}
              color="#4CBB17"
              onPress={() => {
                handleAddProperty();
              }}
            />

            <View style={tailwind`h-10 w-full`}></View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default AddAqarScreen;

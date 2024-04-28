import {
  View,
  ScrollView,
  Text,
  Switch,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import RadioButton from "../components/Input/RadioButton";
import * as React from "react";
import tailwind from "twrnc";
import ImagePickerButton from "../components/Input/ImagePickerButton";
import CustomInput from "../components/Input/CustomInput";
import CustomButton from "../components/Input/CustomButton";
import { SelectList } from "react-native-dropdown-select-list";
import CustomToggle from "../components/Input/CustomToggle";
import {
  districtData,
  governorateData,
  municipalityData,
  propertyCategories,
} from "../components/constants";
import MapChooseLocation from "../components/Map/MapChooseLocation";
import MapView, { Marker, LatLng } from "react-native-maps";
import { Asset } from "react-native-image-picker";

import * as MediaLibrary from "expo-media-library";
import * as ImagePicker from "expo-image-picker";
import { PropertyData, User } from "../context/types";
import { useSelector } from "react-redux";
import { addPropertyData } from "../context/actions/propertiesActions";
import AlertModal from "../components/Display/AlertModal";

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
    isNew: false,
    approved: false,
    ownerID: userData.id,
  };
  const [data, setData] = React.useState<PropertyData>(intialDataState);

  const [alertVisible, setAlertVisible] = React.useState(false);
  const [errorMessage, setErrorMessage] = React.useState("");

  const [isLoading, setIsLoading] = React.useState(false);
  const [chooseLocationVisible, setChooseLocationVisible] =
    React.useState(false);

  React.useEffect(() => {
    console.log(data);
  }, [data]);

  function validateData(data: PropertyData) {
    if (data.images.length < 2) {
      setErrorMessage("You need to select two or more images!");
      return false;
    }
    if (data.category.length < 2) {
      setErrorMessage("You need to select a category for your AD");
      return false;
    }
    if (data.governorate.length < 2) {
      setErrorMessage("You need to select a governorate for your AD");
      return false;
    }
    if (data.municipality.length < 2) {
      setErrorMessage("You need to select a municipality for your AD");
      return false;
    }
    if (data.district.length < 2) {
      setErrorMessage("You need to select a district for your AD");
      return false;
    }
    if (data.coordinates.latitude == 0) {
      setErrorMessage("You need to select a location for your AD");
      return false;
    }
    if (data.title.length < 2) {
      setErrorMessage("You need to enter a title for your AD");
      return false;
    }
    if (data.address.length < 2) {
      setErrorMessage("You need to enter an address for your AD");
      return false;
    }
    if (data.price == 0) {
      setErrorMessage("You need to enter a price for your AD");
      return false;
    }
    if (data.area == 0) {
      setErrorMessage("You need to enter the area of your AD");
      return false;
    }
    if (data.pieces == 0) {
      setErrorMessage("You need to enter the pieces for your AD");
      return false;
    }
    if (data.floors == 0) {
      setErrorMessage("You need to enter the floors for your AD");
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
    console.log("done...");
    setData(intialDataState);
    setIsLoading(false);
    setAlertVisible(true);
  }

  if (isLoading) {
    return (
      <View style={tailwind`flex-1 flex-col items-center justify-center`}>
        <ActivityIndicator size={45} />
      </View>
    );
  }

  return (
    <View>
      <AlertModal
        OnSubmit={() => setAlertVisible(false)}
        titleText="Property post was submited for admin review"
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
        <View style={tailwind`flex-1 flex-col w-full items-center  bg-white `}>
          <View
            style={tailwind`flex-1 flex-row justify-around mt-8 flex-wrap w-full bg-white`}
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
            <Text style={tailwind`font-bold text-xl`}>Select Category: </Text>
          </View>
          <RadioButton
            selectedOption={data.category}
            setSelected={(val) => {
              const { category, ...restData } = data;
              setData({ category: val, ...restData });
            }}
            options={propertyCategories}
            color={"#3062C8"}
          />
          <View
            style={tailwind`flex flex-row my-2 justify-start w-10/12 items-center`}
          >
            <Text style={tailwind`w-27 text-center font-bold text-lg`}>
              Governorate:
            </Text>
            <View style={tailwind` w-40`}>
              <SelectList
                setSelected={(val: string) => {
                  const { governorate, ...restData } = data;
                  setData({ governorate: val, ...restData });
                }}
                data={governorateData}
                save="value"
              />
            </View>
          </View>
          <View
            style={tailwind`flex flex-row my-2 justify-start w-10/12 items-center`}
          >
            <Text style={tailwind`w-27 text-center font-bold text-lg`}>
              Municipality:
            </Text>
            <View style={tailwind` w-40`}>
              <SelectList
                setSelected={(val: string) => {
                  const { municipality, ...restData } = data;
                  setData({ municipality: val, ...restData });
                }}
                data={municipalityData}
                save="value"
              />
            </View>
          </View>
          <View
            style={tailwind`flex flex-row my-2  justify-start w-10/12 items-center`}
          >
            <Text style={tailwind`w-27 text-center font-bold text-lg `}>
              District:
            </Text>
            <View style={tailwind` w-40`}>
              <SelectList
                setSelected={(val: string) => {
                  const { district, ...restData } = data;
                  setData({ district: val, ...restData });
                }}
                data={districtData}
                save="value"
              />
            </View>
          </View>
          {data.coordinates.latitude === 0 ? (
            <CustomButton
              title="Choose Location On Map"
              color="#3062C8"
              onPress={() => {
                setChooseLocationVisible(true);
              }}
              disabled={false}
            />
          ) : (
            <View style={tailwind`flex-row items-center w-10/12 mt-3`}>
              <TouchableOpacity
                disabled={false}
                activeOpacity={0.9}
                style={tailwind`rounded-md flex flex-col items-center justify-center  w-6/12 h-13 bg-[#3062C8]`}
                accessibilityLabel="Learn more about this purple button"
                onPress={() => {
                  setChooseLocationVisible(true);
                }}
              >
                <Text
                  style={tailwind`text-center p-1 text-sm text-white font-bold`}
                >
                  Choose Another Location On Map
                </Text>
              </TouchableOpacity>
              <View style={tailwind`flex-row`}>
                <View
                  style={tailwind`flex-col ml-1 pb-1 mx-1 bg-[#3062C8] rounded`}
                >
                  <Text
                    style={tailwind`text-center pt-1 mx-1 text-sm text-white font-bold`}
                  >
                    Lat:
                  </Text>
                  <Text
                    style={tailwind`text-center px-1  text-sm text-white font-bold`}
                  >
                    {data.coordinates.latitude.toString().substring(0, 8)}
                  </Text>
                </View>
                <View
                  style={tailwind`flex-col ml-1 pb-1 mx-1 bg-[#3062C8] rounded`}
                >
                  <Text
                    style={tailwind`text-center pt-1 mx-1 text-sm text-white font-bold`}
                  >
                    Long:
                  </Text>
                  <Text
                    style={tailwind`text-center px-1  text-sm text-white font-bold`}
                  >
                    {data.coordinates.longitude.toString().substring(0, 8)}
                  </Text>
                </View>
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
              placeholder="title"
              label="Title"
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
              placeholder="location"
              label="Aqar location"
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
              placeholder="price"
              label="Price"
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
              placeholder="area"
              label="Area"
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
              placeholder="pieces"
              label="Pieces"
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
              placeholder="floors"
              label="Floors"
            />

            <View style={tailwind`flex flex-row items-center w-10/12`}>
              <CustomToggle
                title="Garage:"
                optionOne="Yes"
                optionTwo="No"
                currentValue={data.garage}
                setValue={(val) => {
                  const { garage, ...restData } = data;
                  setData({ garage: val, ...restData });
                }}
              />
            </View>
            <View style={tailwind`flex flex-row items-center w-10/12`}>
              <CustomToggle
                title="State:"
                optionOne="New"
                optionTwo="Used"
                currentValue={data.isNew}
                setValue={(val) => {
                  const { isNew, ...restData } = data;
                  setData({ isNew: val, ...restData });
                }}
              />
            </View>
            {errorMessage == "" ? (
              ""
            ) : (
              <Text style={tailwind`mt-2 font-bold text-lg text-[#FF5733]`}>
                {errorMessage}
              </Text>
            )}
            <CustomButton
              disabled={isLoading}
              title="Add property"
              color="#3062C8"
              onPress={() => {
                handleAddProperty();
              }}
            />

            <View style={tailwind`h-4`}></View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default AddAqarScreen;

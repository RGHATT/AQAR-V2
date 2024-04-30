import { View, Text, ScrollView, ActivityIndicator } from "react-native";
import React from "react";
import CustomToggle from "../Input/CustomToggle";
import tailwind from "twrnc";
import RadioButton from "../Input/RadioButton";
import { SelectList } from "react-native-dropdown-select-list";
import CustomInput from "../Input/CustomInput";
import CustomButton from "../Input/CustomButton";
import {
  districtData,
  governorateData,
  municipalityData,
  propertyCategories,
} from "../constants";
import CustomDropDown from "../Input/CustomDropDown";
import CustomRangeSlider from "../Input/CustomRangeSlider";
import FiltersToggle from "../Input/FiltersToggle";
import { FiltersData, User } from "../../context/types";
import { useDispatch } from "react-redux";
import { addRequestToAdmin } from "../../context/actions/requestsActions";
import { useSelector } from "react-redux";
import AlertModal from "../Display/AlertModal";

export default function AddRequest() {
  const [isLoading, setIsloading] = React.useState(false);
  const [alertVisible, setAlertVisible] = React.useState(false);

  const [errorMessage, setErrorMessage] = React.useState("");

  const userData = useSelector((state: any) => state.auth).user as User;
  const requestsData = useSelector((state: any) => state.requests)
    .myRequests as FiltersData[];
  const dispatch = useDispatch<any>();
  const [data, setData] = React.useState<FiltersData>({
    ownerID: "",
    category: "",
    governorate: "",
    municipality: "",
    district: "",
    priceLow: 20000,
    priceHigh: 500000,
    areaLow: 10,
    areaHigh: 2500,
    piecesLow: 1,
    piecesHigh: 50,
    garage: false,
    isNew: false,
  });

  function validateData(data: FiltersData) {
    if (data.category == "") {
      setErrorMessage("please choose a category");
      return false;
    }
    if (data.governorate == "") {
      setErrorMessage("please choose a governorate");
      return false;
    }
    if (data.municipality == "") {
      setErrorMessage("please choose a municipality");
      return false;
    }
    if (data.district == "") {
      setErrorMessage("please choose a district");
      return false;
    }
    return true;
  }

  async function handleAddRequest() {
    if (!validateData(data)) return;
    setIsloading(true);
    setErrorMessage("");
    await dispatch(
      addRequestToAdmin(data, userData.id, (error) => {
        console.error(error);
      })
    );
    console.log(requestsData.length);
    setAlertVisible(true);
    setIsloading(false);
  }

  if (isLoading) {
    return <ActivityIndicator />;
  }

  return (
    <View>
      <AlertModal
        OnSubmit={() => setAlertVisible(false)}
        titleText="Your request was submited for admin review"
        modalVisible={alertVisible}
      />
      <ScrollView>
        <View style={tailwind`flex-1 flex-col w-full items-center  bg-white `}>
          <View style={tailwind`px-3 my-2 w-full`}>
            <Text style={tailwind`font-bold text-xl`}>Select Category: </Text>
          </View>
          <RadioButton
            setSelected={(value) => {
              const { category, ...restData } = data;
              setData({ category: value, ...restData });
            }}
            selectedOption={data.category}
            options={propertyCategories}
            color={"#3062C8"}
          />

          <CustomDropDown
            label="Governorate:"
            data={governorateData}
            setSelected={(value: string) => {
              const { governorate, ...restData } = data;
              setData({ governorate: value, ...restData });
            }}
          />
          <CustomDropDown
            label="Municipality:"
            data={municipalityData}
            setSelected={(value: string) => {
              const { municipality, ...restData } = data;
              setData({ municipality: value, ...restData });
            }}
          />
          <CustomDropDown
            label="District:"
            data={districtData}
            setSelected={(value: string) => {
              const { district, ...restData } = data;
              setData({ district: value, ...restData });
            }}
          />
          <View style={tailwind`flex-1 items-center w-full`}>
            <CustomRangeSlider
              start={20000}
              end={500000}
              minRange={50000}
              step={1000}
              lowValue={data.priceLow}
              highValue={data.priceHigh}
              setLowValue={(value) => {
                const { priceLow, ...restData } = data;
                setData({ priceLow: value, ...restData });
              }}
              setHighValue={(value) => {
                const { priceHigh, ...restData } = data;
                setData({ priceHigh: value, ...restData });
              }}
              label={"Price range"}
            />
            <CustomRangeSlider
              start={10}
              end={2500}
              minRange={30}
              step={10}
              lowValue={data.areaLow}
              highValue={data.areaHigh}
              setLowValue={(value) => {
                const { areaLow, ...restData } = data;
                setData({ areaLow: value, ...restData });
              }}
              setHighValue={(value) => {
                const { areaHigh, ...restData } = data;
                setData({ areaHigh: value, ...restData });
              }}
              label={"Area range"}
            />
            <CustomRangeSlider
              start={1}
              end={50}
              minRange={5}
              step={1}
              lowValue={data.piecesLow}
              highValue={data.piecesHigh}
              setLowValue={(value) => {
                const { piecesLow, ...restData } = data;
                setData({ piecesLow: value, ...restData });
              }}
              setHighValue={(value) => {
                const { piecesHigh, ...restData } = data;
                setData({ piecesHigh: value, ...restData });
              }}
              label={"Number of pieces"}
            />
            <View style={tailwind`flex-col items-center mb-6 w-full`}>
              <FiltersToggle
                title="Garage"
                optionOne="Yes"
                optionTwo="No"
                currentValue={data.garage}
                setValue={(value) => {
                  const { garage, ...restData } = data;
                  setData({ garage: value, ...restData });
                }}
              />
              <FiltersToggle
                title="Condition"
                optionOne="New"
                optionTwo="Used"
                currentValue={data.isNew}
                setValue={(value) => {
                  const { isNew, ...restData } = data;
                  setData({ isNew: value, ...restData });
                }}
              />
              {errorMessage == "" ? (
                ""
              ) : (
                <Text style={tailwind`mt-2 font-bold text-lg text-[#FF5733]`}>
                  {errorMessage}
                </Text>
              )}
              <CustomButton
                disabled={isLoading}
                title="Add Request"
                color="#3062C8"
                onPress={() => {
                  handleAddRequest();
                }}
              />
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

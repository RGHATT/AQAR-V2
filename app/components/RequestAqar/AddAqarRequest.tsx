import { View, Text, ScrollView, ActivityIndicator } from "react-native";
import React from "react";
import CustomToggle from "../Input/CustomToggle";
import tailwind from "twrnc";
import RadioButton from "../Input/RadioButton";
import SelectList from "../../components/react-native-dropdown-select-list/components/SelectList";
import CustomInput from "../Input/CustomInput";
import CustomButton from "../Input/CustomButton";
import {
  districtData,
  governorateData,
  municipalityData,
  propertyCategories,
} from "../constants";
import CustomRangeSlider from "../Input/CustomRangeSlider";
import FiltersToggle from "../Input/FiltersToggle";
import { FiltersData, User } from "../../context/types";
import { useDispatch } from "react-redux";
import { addRequestToAdmin } from "../../context/actions/requestsActions";
import { useSelector } from "react-redux";
import AlertModal from "../Display/AlertModal";
import { useTheme } from "../../context/themeContext";
import i18n from "../../i18n/I18n";

export default function AddRequest() {
  const [isLoading, setIsloading] = React.useState(false);
  const [alertVisible, setAlertVisible] = React.useState(false);
  const { theme } = useTheme();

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
    furnished: false,
    garage: false,
  });

  function validateData(data: FiltersData) {
    if (data.category == "") {
      setErrorMessage(i18n.t("please choose a category"));
      return false;
    }
    if (data.governorate == "") {
      setErrorMessage(i18n.t("please choose a governorate"));
      return false;
    }
    if (data.municipality == "") {
      setErrorMessage(i18n.t("please choose a municipality"));
      return false;
    }
    if (data.district == "") {
      setErrorMessage(i18n.t("please choose a district"));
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
    setData({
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
      furnished: false,
      garage: false,
    });
    setAlertVisible(true);
    setIsloading(false);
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
    <View>
      <AlertModal
        OnSubmit={() => setAlertVisible(false)}
        titleText={i18n.t("your request was submited for admin review")}
        modalVisible={alertVisible}
      />
      <ScrollView>
        <View
          style={tailwind`flex-1 flex-col w-full items-center  bg-[${theme.background}] `}
        >
          <View style={tailwind`px-3 my-2 w-full`}>
            <Text style={tailwind`font-bold text-[${theme.text}] text-xl`}>
              {i18n.t("select category") + ":"}
            </Text>
          </View>
          <RadioButton
            setSelected={(value) => {
              const { category, ...restData } = data;
              setData({ category: value, ...restData });
            }}
            selectedOption={data.category}
            options={propertyCategories}
            color={"#4CBB17"}
          />
          <View
            style={tailwind`flex flex-row my-2 justify-center w-10/12 items-center`}
          >
            {i18n.locale == "en" ? (
              <Text
                style={tailwind`w-30 text-[${theme.text}] text-start font-bold text-base`}
              >
                {i18n.t("governorate")}
              </Text>
            ) : (
              ""
            )}
            <View style={tailwind` w-35`}>
              <SelectList
                placeholder="select option"
                dropdownTextStyles={tailwind`text-[${theme.text}]`}
                inputStyles={tailwind`text-[${theme.text}]`}
                boxStyles={tailwind`${
                  theme.dark ? "" : "bg-white"
                } border-white`}
                maxHeight={130}
                setSelected={(val: string) => {
                  const { governorate, ...restData } = data;
                  setData({ governorate: val, ...restData });
                }}
                data={governorateData}
                save="value"
              />
            </View>
            {i18n.locale == "ar" ? (
              <Text
                style={tailwind`w-30 text-[${theme.text}] text-start font-bold text-base`}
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
                style={tailwind`w-30 text-[${theme.text}] text-start font-bold text-base`}
              >
                {i18n.t("municipality")}
              </Text>
            ) : (
              ""
            )}

            <View style={tailwind` w-35`}>
              <SelectList
                dropdownTextStyles={tailwind`text-[${theme.text}]`}
                inputStyles={tailwind`text-[${theme.text}]`}
                boxStyles={tailwind`${
                  theme.dark ? "" : "bg-white"
                } border-white`}
                disabled={data.governorate == ""}
                placeholder="select option"
                maxHeight={130}
                setSelected={(val: string) => {
                  const { municipality, ...restData } = data;
                  setData({ municipality: val, ...restData });
                }}
                data={municipalityData[data.governorate]}
                save="value"
              />
            </View>
            {i18n.locale == "ar" ? (
              <Text
                style={tailwind`w-30 text-[${theme.text}] text-start font-bold text-base`}
              >
                {i18n.t("municipality")}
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
                style={tailwind`w-30 text-[${theme.text}] text-start font-bold text-base`}
              >
                {i18n.t("district")}
              </Text>
            ) : (
              ""
            )}
            <View style={tailwind` w-35`}>
              <SelectList
                placeholder="select option"
                disabled={data.municipality == ""}
                dropdownTextStyles={tailwind`text-[${theme.text}]`}
                inputStyles={tailwind`text-[${theme.text}]`}
                boxStyles={tailwind`${
                  theme.dark ? "" : "bg-white"
                } border-white`}
                maxHeight={130}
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
                style={tailwind`w-30 text-[${theme.text}] text-start font-bold text-base`}
              >
                {i18n.t("district")}
              </Text>
            ) : (
              ""
            )}
          </View>
          <View style={tailwind`flex-1 items-center w-full`}>
            <CustomRangeSlider
              start={20000}
              end={500000}
              lowValue={isNaN(data.priceLow) ? 20000 : data.priceLow}
              highValue={isNaN(data.priceHigh) ? 500000 : data.priceHigh}
              setLowValue={(value) => {
                const sanitizedValue = isNaN(value)
                  ? 20000
                  : Math.max(20000, Math.min(value, 500000)); // Clamp and sanitize
                const { priceLow, ...restData } = data;
                setData({ priceLow: sanitizedValue, ...restData });
              }}
              setHighValue={(value) => {
                const sanitizedValue = isNaN(value)
                  ? 500000
                  : Math.max(20000, Math.min(value, 500000)); // Clamp and sanitize
                const { priceHigh, ...restData } = data;
                setData({ priceHigh: sanitizedValue, ...restData });
              }}
              label={i18n.t("price range")}
            />
            <CustomRangeSlider
              start={10}
              end={2500}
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
              label={i18n.t("area range")}
            />
            <CustomRangeSlider
              start={1}
              end={10}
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
              label={i18n.t("number of pieces")}
            />
            <View
              style={tailwind`flex-row justify-center w-full items-center  mb-3 w-full`}
            >
              <FiltersToggle
                title={i18n.t("furnished")}
                optionOne={i18n.t("yes")}
                optionTwo={i18n.t("no")}
                currentValue={data.furnished}
                setValue={(value) => {
                  const { furnished, ...restData } = data;
                  setData({ furnished: value, ...restData });
                }}
              />
              <FiltersToggle
                title={i18n.t("garage")}
                optionOne={i18n.t("yes")}
                optionTwo={i18n.t("no")}
                currentValue={data.garage}
                setValue={(value) => {
                  const { garage, ...restData } = data;
                  setData({ garage: value, ...restData });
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
            <View style={tailwind`flex items-center w-full mb-5`}>
              <CustomButton
                disabled={isLoading}
                title={i18n.t("add request")}
                color="#4CBB17"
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

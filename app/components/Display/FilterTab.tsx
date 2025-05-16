// import {
//   View,
//   Text,
//   Animated,
//   PanResponder,
//   ScrollView,
//   TouchableOpacity,
// } from "react-native";
// import React, { useRef } from "react";
// import tailwind from "twrnc";
// import RadioButton from "../Input/RadioButton";
// import {
//   districtData,
//   governorateData,
//   municipalityData,
//   propertyCategories,
// } from "../constants";
// import CustomInput from "../Input/CustomInput";
// import CustomRangeSlider from "../Input/CustomRangeSlider";
// import CustomToggle from "../Input/CustomToggle";
// import FiltersToggle from "../Input/FiltersToggle";
// import { FiltersData } from "../../context/types";
// import SelectList from "../react-native-dropdown-select-list/components/SelectList";
// import { useTheme } from "../../context/themeContext";
// import { Icon } from "@rneui/base";
// import i18n from "../../i18n/I18n";

// interface IFiltersTabProps {
//   filtersData: FiltersData;
//   setFiltersData: (data: FiltersData) => void;
//   onClose: () => void;
//   translateY: Animated.Value;
//   isOpen: boolean;
//   setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
// }

// export default function FiltersTab({
//   setFiltersData,
//   filtersData,
//   translateY,
//   setIsOpen,
//   onClose,
// }: IFiltersTabProps) {
//   const { theme } = useTheme();
//   const panResponder = useRef(
//     PanResponder.create({
//       onStartShouldSetPanResponder: () => true,
//       onPanResponderMove: (evt, gesture) => {
//         if (gesture.dy > 0) {
//           translateY.setValue(gesture.dy);
//         }
//       },
//       onPanResponderRelease: (_, gesture) => {
//         if (gesture.dy > 50) {
//           setIsOpen(false);
//           Animated.timing(translateY, {
//             toValue: 800,
//             duration: 300,
//             useNativeDriver: false,
//           }).start();
//         } else {
//           setIsOpen(true);
//           Animated.spring(translateY, {
//             toValue: 0,
//             useNativeDriver: false,
//           }).start();
//         }
//       },
//     })
//   ).current;

//   return (
//     <Animated.View
//       style={[
//         tailwind`absolute  bottom-0 left-0 right-0 items-center`,
//         {
//           transform: [{ translateY: translateY }],
//         },
//       ]}
//     >
//       <View
//         style={tailwind`flex-col items-center w-90 h-150 rounded-3xl bg-[${theme.background}]`}
//       >
//         <View
//           style={tailwind`flex-row items-center justify-between w-full px-4 pt-3`}
//         >
//           <TouchableOpacity
//             onPress={() => {
//               console.log("Back arrow pressed");
//               setIsOpen(false);
//               onClose();
//             }}
//             style={tailwind`mx-2 mr-5 z-10`}
//           >
//             <Icon
//               size={30}
//               name="arrow-back-outline"
//               type="ionicon"
//               color={theme.iconPrimary}
//             />
//           </TouchableOpacity>
//         </View>
//         <View
//           style={tailwind`absolute top--2 w-12/12 my-2 h-14 rounded-full`}
//           {...panResponder.panHandlers}
//         ></View>
//         <ScrollView contentContainerStyle={tailwind`flex-col items-center `}>
//           <Text style={tailwind`text-[${theme.text}] mt-1 font-bold text-xl`}>
//             {i18n.t("filters")}
//           </Text>
//           <View style={tailwind`w-10.6/12 my-1 h-0.5 bg-slate-100`}></View>
//           <View style={tailwind`h-15`}>
//             <RadioButton
//               selectedOption={filtersData.category}
//               setSelected={(value) => {
//                 const { category, ...restData } = filtersData;
//                 setFiltersData({ category: value, ...restData });
//               }}
//               options={propertyCategories}
//               color={"#4CBB17"}
//             />
//           </View>
//           <View
//             style={tailwind`flex flex-row my-2 justify-center w-10/12 items-center`}
//           >
//             {i18n.locale == "en" ? (
//               <Text
//                 style={tailwind`text-[${theme.text}] w-28 justify-self-start  font-bold text-base`}
//               >
//                 {i18n.t("governorate")}
//               </Text>
//             ) : (
//               ""
//             )}
//             <View style={tailwind` w-35`}>
//               <SelectList
//                 placeholder="select option"
//                 dropdownTextStyles={tailwind`text-[${theme.text}]`}
//                 inputStyles={tailwind`text-[${theme.text}]`}
//                 boxStyles={tailwind`${
//                   theme.dark ? "" : "bg-white"
//                 } border-white`}
//                 maxHeight={130}
//                 setSelected={(val: string) => {
//                   const { governorate, ...restData } = filtersData;
//                   setFiltersData({ governorate: val, ...restData });
//                 }}
//                 data={governorateData}
//                 save="value"
//               />
//             </View>
//             {i18n.locale == "ar" ? (
//               <Text
//                 style={tailwind`text-[${theme.text}] w-25 justify-self-start  font-bold text-base`}
//               >
//                 {i18n.t("governorate")}
//               </Text>
//             ) : (
//               ""
//             )}
//           </View>
//           <View
//             style={tailwind`flex flex-row my-2 justify-center w-10/12 items-center`}
//           >
//             {i18n.locale == "en" ? (
//               <Text
//                 style={tailwind`text-[${theme.text}] w-28 justify-self-start  font-bold text-base`}
//               >
//                 {i18n.t("municipality")}
//               </Text>
//             ) : (
//               ""
//             )}
//             <View style={tailwind` w-35`}>
//               <SelectList
//                 placeholder="select option"
//                 dropdownTextStyles={tailwind`text-[${theme.text}]`}
//                 inputStyles={tailwind`text-[${theme.text}]`}
//                 boxStyles={tailwind`${
//                   theme.dark ? "" : "bg-white"
//                 } border-white`}
//                 disabled={filtersData.governorate == ""}
//                 maxHeight={130}
//                 setSelected={(val: string) => {
//                   const { municipality, ...restData } = filtersData;
//                   setFiltersData({ municipality: val, ...restData });
//                 }}
//                 data={municipalityData[filtersData.governorate]}
//                 save="value"
//               />
//             </View>
//             {i18n.locale == "ar" ? (
//               <Text
//                 style={tailwind`w-25 text-[${theme.text}] justify-self-start  font-bold text-base`}
//               >
//                 {i18n.t("municipality")}
//               </Text>
//             ) : (
//               ""
//             )}
//           </View>
//           <View
//             style={tailwind`flex flex-row my-2 justify-center w-10/12 items-center`}
//           >
//             {i18n.locale == "en" ? (
//               <Text
//                 style={tailwind`text-[${theme.text}] w-28 justify-self-start  font-bold text-base`}
//               >
//                 {i18n.t("district")}
//               </Text>
//             ) : (
//               ""
//             )}
//             <View style={tailwind` w-35`}>
//               <SelectList
//                 placeholder="select option"
//                 dropdownTextStyles={tailwind`text-[${theme.text}]`}
//                 inputStyles={tailwind`text-[${theme.text}]`}
//                 boxStyles={tailwind`${
//                   theme.dark ? "" : "bg-white"
//                 } border-white`}
//                 disabled={filtersData.municipality == ""}
//                 maxHeight={130}
//                 setSelected={(val: string) => {
//                   const { district, ...restData } = filtersData;
//                   setFiltersData({ district: val, ...restData });
//                 }}
//                 data={districtData[filtersData.municipality]}
//                 save="value"
//               />
//             </View>
//             {i18n.locale == "ar" ? (
//               <Text
//                 style={tailwind`text-[${theme.text}] w-25 justify-self-start  font-bold text-base`}
//               >
//                 {i18n.t("district")}
//               </Text>
//             ) : (
//               ""
//             )}
//           </View>
//           <CustomRangeSlider
//             start={20000}
//             end={500000}
//             lowValue={filtersData.priceLow}
//             highValue={filtersData.priceHigh}
//             setLowValue={(value) => {
//               const { priceLow, ...restData } = filtersData;
//               setFiltersData({ priceLow: value, ...restData });
//             }}
//             setHighValue={(value) => {
//               const { priceHigh, ...restData } = filtersData;
//               setFiltersData({ priceHigh: value, ...restData });
//             }}
//             label={i18n.t("price range")}
//           />
//           <CustomRangeSlider
//             start={10}
//             end={2500}
//             lowValue={filtersData.areaLow}
//             highValue={filtersData.areaHigh}
//             setLowValue={(value) => {
//               const { areaLow, ...restData } = filtersData;
//               setFiltersData({ areaLow: value, ...restData });
//             }}
//             setHighValue={(value) => {
//               const { areaHigh, ...restData } = filtersData;
//               setFiltersData({ areaHigh: value, ...restData });
//             }}
//             label={i18n.t("area range")}
//           />
//           <CustomRangeSlider
//             start={1}
//             end={50}
//             lowValue={filtersData.piecesLow}
//             highValue={filtersData.piecesHigh}
//             setLowValue={(value) => {
//               const { piecesLow, ...restData } = filtersData;
//               setFiltersData({ piecesLow: value, ...restData });
//             }}
//             setHighValue={(value) => {
//               const { piecesHigh, ...restData } = filtersData;
//               setFiltersData({ piecesHigh: value, ...restData });
//             }}
//             label={i18n.t("number of pieces")}
//           />
//           <View style={tailwind`flex-row mb-6`}>
//             <FiltersToggle
//               title={i18n.t("garage")}
//               optionOne={i18n.t("yes")}
//               optionTwo={i18n.t("no")}
//               currentValue={filtersData.garage}
//               setValue={(value) => {
//                 const { garage, ...restData } = filtersData;
//                 setFiltersData({ garage: value, ...restData });
//               }}
//             />
//             <FiltersToggle
//               title={i18n.t("furnished")}
//               optionOne={i18n.t("yes")}
//               optionTwo={i18n.t("no")}
//               currentValue={filtersData.furnished}
//               setValue={(value) => {
//                 const { furnished, ...restData } = filtersData;
//                 setFiltersData({ furnished: value, ...restData });
//               }}
//             />
//           </View>
//         </ScrollView>
//       </View>
//     </Animated.View>
//   );
// }

import {
  View,
  Text,
  Animated,
  PanResponder,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import React, { useRef } from "react";
import tailwind from "twrnc";
import RadioButton from "../Input/RadioButton";
import CustomButton from "../Input/CustomButton";
import {
  districtData,
  governorateData,
  municipalityData,
  propertyCategories,
} from "../constants";
import CustomInput from "../Input/CustomInput";
import CustomRangeSlider from "../Input/CustomRangeSlider";
import CustomToggle from "../Input/CustomToggle";
import FiltersToggle from "../Input/FiltersToggle";
import { FiltersData } from "../../context/types";
import SelectList from "../react-native-dropdown-select-list/components/SelectList";
import { useTheme } from "../../context/themeContext";
import { Icon } from "@rneui/base";
import i18n from "../../i18n/I18n";

interface IFiltersTabProps {
  filtersData: FiltersData;
  setFiltersData: (data: FiltersData) => void;
  onClose: () => void;
  translateY: Animated.Value;
  isOpen: boolean;
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function FiltersTab({
  setFiltersData,
  filtersData,
  translateY,
  setIsOpen,
  onClose,
}: IFiltersTabProps) {
  const { theme } = useTheme();
  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onPanResponderMove: (evt, gesture) => {
        if (gesture.dy > 0) {
          translateY.setValue(gesture.dy);
        }
      },
      onPanResponderRelease: (_, gesture) => {
        if (gesture.dy > 50) {
          setIsOpen(false);
          Animated.timing(translateY, {
            toValue: 800,
            duration: 300,
            useNativeDriver: false,
          }).start();
        } else {
          setIsOpen(true);
          Animated.spring(translateY, {
            toValue: 0,
            useNativeDriver: false,
          }).start();
        }
      },
    })
  ).current;

  // Function to clear filters
  const clearFilters = () => {
    setFiltersData({
      id: "",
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
      furnished: false,
    });
  };

  // Function to apply filters (closes the tab)
  const applyFilters = () => {
    onClose();
    setIsOpen(false);
  };

  const generateRangeOptions = (start: number, end: number, step: number) => {
    const options = [];
    for (let i = start; i <= end; i += step) {
      options.push({ key: i.toString(), value: i.toString() });
    }
    return options;
  };

  return (
    <Animated.View
      style={[
        tailwind`absolute bottom-0 left-0 right-0 items-center`,
        {
          transform: [{ translateY: translateY }],
        },
      ]}
    >
      <View
        style={tailwind`flex-col items-center w-90 h-150 rounded-3xl bg-[${theme.background}]`}
      >
        <View
          style={tailwind`flex-row items-center justify-between w-full px-4 pt-3`}
        >
          <TouchableOpacity
            onPress={() => {
              console.log("Back arrow pressed");
              setIsOpen(false);
              onClose();
            }}
            style={tailwind`mx-2 mr-5 z-10`}
          >
            <Icon
              size={30}
              name="arrow-back-outline"
              type="ionicon"
              color={theme.iconPrimary}
            />
          </TouchableOpacity>
        </View>
        <View
          style={tailwind`absolute top--2 w-12/12 my-2 h-14 rounded-full`}
          {...panResponder.panHandlers}
        ></View>
        <ScrollView
          contentContainerStyle={tailwind`flex-col items-center pb-4`}
        >
          <Text style={tailwind`text-[${theme.text}] mt-1 font-bold text-xl`}>
            {i18n.t("filters")}
          </Text>
          <View style={tailwind`w-10.6/12 my-1 h-0.5 bg-slate-100`}></View>
          <View style={tailwind`h-15`}>
            <RadioButton
              selectedOption={filtersData.category}
              setSelected={(value) => {
                const { category, ...restData } = filtersData;
                setFiltersData({ category: value, ...restData });
              }}
              options={propertyCategories}
              color={"#4CBB17"}
            />
          </View>
          {/* Dropdowns for Location (shown only in dropdown mode) */}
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
                  const { governorate, ...restData } = filtersData;
                  setFiltersData({
                    governorate: val,
                    ...restData,
                    municipality: "",
                    district: "",
                  });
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
                placeholder="select option"
                defaultOption={
                  filtersData.municipality
                    ? {
                        key: filtersData.municipality,
                        value: filtersData.municipality,
                      }
                    : { key: "", value: "" }
                }
                dropdownTextStyles={tailwind`text-[${theme.text}]`}
                inputStyles={tailwind`text-[${theme.text}]`}
                boxStyles={tailwind`${
                  theme.dark ? "" : "bg-white"
                } border-white`}
                disabled={!filtersData.governorate}
                setSelected={(val: string) => {
                  const { municipality, ...restData } = filtersData;
                  setFiltersData({
                    municipality: val,
                    ...restData,
                    district: "",
                  });
                }}
                data={
                  filtersData.governorate &&
                  municipalityData[filtersData.governorate]
                    ? municipalityData[filtersData.governorate].map(
                        (m: any) => ({
                          key: m.name,
                          value: m.name,
                        })
                      )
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
                  filtersData.district
                    ? { key: filtersData.district, value: filtersData.district }
                    : { key: "", value: "" }
                }
                dropdownTextStyles={tailwind`text-[${theme.text}]`}
                inputStyles={tailwind`text-[${theme.text}]`}
                boxStyles={tailwind`${
                  theme.dark ? "" : "bg-white"
                } border-white`}
                disabled={!filtersData.municipality}
                setSelected={(val: string) => {
                  const { district, ...restData } = filtersData;
                  setFiltersData({ district: val, ...restData });
                }}
                data={
                  filtersData.municipality &&
                  districtData[filtersData.municipality]
                    ? districtData[filtersData.municipality].map((d: any) => ({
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
          {/* <View
            style={tailwind`flex flex-row my-2 justify-center w-10/12 items-center`}
          >
            {i18n.locale == "en" ? (
              <Text
                style={tailwind`text-[${theme.text}] w-28 justify-self-start font-bold text-base`}
              >
                {i18n.t("governorate")}
              </Text>
            ) : (
              ""
            )}
            <View style={tailwind`w-35`}>
              <SelectList
                placeholder="select option"
                dropdownTextStyles={tailwind`text-[${theme.text}]`}
                inputStyles={tailwind`text-[${theme.text}]`}
                boxStyles={tailwind`${
                  theme.dark ? "" : "bg-white"
                } border-white`}
                maxHeight={130}
                setSelected={(val: string) => {
                  const { governorate, ...restData } = filtersData;
                  setFiltersData({ governorate: val, ...restData });
                }}
                data={governorateData}
                save="value"
              />
            </View>
            {i18n.locale == "ar" ? (
              <Text
                style={tailwind`text-[${theme.text}] w-25 justify-self-start font-bold text-base`}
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
                style={tailwind`text-[${theme.text}] w-28 justify-self-start font-bold text-base`}
              >
                {i18n.t("municipality")}
              </Text>
            ) : (
              ""
            )}
            <View style={tailwind`w-35`}>
              <SelectList
                placeholder="select option"
                dropdownTextStyles={tailwind`text-[${theme.text}]`}
                inputStyles={tailwind`text-[${theme.text}]`}
                boxStyles={tailwind`${
                  theme.dark ? "" : "bg-white"
                } border-white`}
                disabled={filtersData.governorate == ""}
                maxHeight={130}
                setSelected={(val: string) => {
                  const { municipality, ...restData } = filtersData;
                  setFiltersData({ municipality: val, ...restData });
                }}
                data={municipalityData[filtersData.governorate]}
                save="value"
              />
            </View>
            {i18n.locale == "ar" ? (
              <Text
                style={tailwind`w-25 text-[${theme.text}] justify-self-start font-bold text-base`}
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
                style={tailwind`text-[${theme.text}] w-28 justify-self-start font-bold text-base`}
              >
                {i18n.t("district")}
              </Text>
            ) : (
              ""
            )}
            <View style={tailwind`w-35`}>
              <SelectList
                placeholder="select option"
                dropdownTextStyles={tailwind`text-[${theme.text}]`}
                inputStyles={tailwind`text-[${theme.text}]`}
                boxStyles={tailwind`${
                  theme.dark ? "" : "bg-white"
                } border-white`}
                disabled={filtersData.municipality == ""}
                maxHeight={130}
                setSelected={(val: string) => {
                  const { district, ...restData } = filtersData;
                  setFiltersData({ district: val, ...restData });
                }}
                data={districtData[filtersData.municipality]}
                save="value"
              />
            </View>
            {i18n.locale == "ar" ? (
              <Text
                style={tailwind`text-[${theme.text}] w-25 justify-self-start font-bold text-base`}
              >
                {i18n.t("district")}
              </Text>
            ) : (
              ""
            )}
          </View> */}
          {/* Price Range Dropdowns */}
          <View style={tailwind`w-10/12 my-2`}>
            <Text
              style={tailwind`text-[${theme.text}] font-bold text-base mb-2`}
            >
              {i18n.t("price range")}
            </Text>
            <View style={tailwind`flex-row justify-between`}>
              <View style={tailwind`w-5/12`}>
                <SelectList
                  placeholder="min price"
                  dropdownTextStyles={tailwind`text-[${theme.text}]`}
                  inputStyles={tailwind`text-[${theme.text}]`}
                  boxStyles={tailwind`${
                    theme.dark ? "" : "bg-white"
                  } border-white`}
                  maxHeight={130}
                  setSelected={(val: string) => {
                    const value = parseInt(val);
                    if (value <= filtersData.priceHigh) {
                      const { priceLow, ...restData } = filtersData;
                      setFiltersData({ priceLow: value, ...restData });
                    }
                  }}
                  data={generateRangeOptions(20000, 500000, 10000)}
                  save="value"
                  defaultOption={
                    filtersData.priceLow
                      ? {
                          key: filtersData.priceLow.toString(),
                          value: filtersData.priceLow.toString(),
                        }
                      : undefined
                  }
                />
              </View>
              <View style={tailwind`w-5/12`}>
                <SelectList
                  placeholder="max price"
                  dropdownTextStyles={tailwind`text-[${theme.text}]`}
                  inputStyles={tailwind`text-[${theme.text}]`}
                  boxStyles={tailwind`${
                    theme.dark ? "" : "bg-white"
                  } border-white`}
                  maxHeight={130}
                  setSelected={(val: string) => {
                    const value = parseInt(val);
                    if (value >= filtersData.priceLow) {
                      const { priceHigh, ...restData } = filtersData;
                      setFiltersData({ priceHigh: value, ...restData });
                    }
                  }}
                  data={generateRangeOptions(20000, 500000, 10000)}
                  save="value"
                  defaultOption={
                    filtersData.priceHigh
                      ? {
                          key: filtersData.priceHigh.toString(),
                          value: filtersData.priceHigh.toString(),
                        }
                      : undefined
                  }
                />
              </View>
            </View>
          </View>

          {/* Area Range Dropdowns */}
          <View style={tailwind`w-10/12 my-2`}>
            <Text
              style={tailwind`text-[${theme.text}] font-bold text-base mb-2`}
            >
              {i18n.t("area range")}
            </Text>
            <View style={tailwind`flex-row justify-between`}>
              <View style={tailwind`w-5/12`}>
                <SelectList
                  placeholder="min area"
                  dropdownTextStyles={tailwind`text-[${theme.text}]`}
                  inputStyles={tailwind`text-[${theme.text}]`}
                  boxStyles={tailwind`${
                    theme.dark ? "" : "bg-white"
                  } border-white`}
                  maxHeight={130}
                  setSelected={(val: string) => {
                    const value = parseInt(val);
                    if (value <= filtersData.areaHigh) {
                      const { areaLow, ...restData } = filtersData;
                      setFiltersData({ areaLow: value, ...restData });
                    }
                  }}
                  data={generateRangeOptions(10, 2500, 10)}
                  save="value"
                  defaultOption={
                    filtersData.areaLow
                      ? {
                          key: filtersData.areaLow.toString(),
                          value: filtersData.areaLow.toString(),
                        }
                      : undefined
                  }
                />
              </View>
              <View style={tailwind`w-5/12`}>
                <SelectList
                  placeholder="max area"
                  dropdownTextStyles={tailwind`text-[${theme.text}]`}
                  inputStyles={tailwind`text-[${theme.text}]`}
                  boxStyles={tailwind`${
                    theme.dark ? "" : "bg-white"
                  } border-white`}
                  maxHeight={130}
                  setSelected={(val: string) => {
                    const value = parseInt(val);
                    if (value >= filtersData.areaLow) {
                      const { areaHigh, ...restData } = filtersData;
                      setFiltersData({ areaHigh: value, ...restData });
                    }
                  }}
                  data={generateRangeOptions(10, 2500, 10)}
                  save="value"
                  defaultOption={
                    filtersData.areaHigh
                      ? {
                          key: filtersData.areaHigh.toString(),
                          value: filtersData.areaHigh.toString(),
                        }
                      : undefined
                  }
                />
              </View>
            </View>
          </View>

          {/* Number of Pieces Dropdowns (Conditional) */}
          {propertyCategories.find((cat) => cat.value === filtersData.category)
            ?.type === 1 && (
            <View style={tailwind`w-10/12 my-2`}>
              <Text
                style={tailwind`text-[${theme.text}] font-bold text-base mb-2`}
              >
                {i18n.t("number of pieces")}
              </Text>
              <View style={tailwind`flex-row justify-between`}>
                <View style={tailwind`w-5/12`}>
                  <SelectList
                    placeholder="min pieces"
                    dropdownTextStyles={tailwind`text-[${theme.text}]`}
                    inputStyles={tailwind`text-[${theme.text}]`}
                    boxStyles={tailwind`${
                      theme.dark ? "" : "bg-white"
                    } border-white`}
                    maxHeight={130}
                    setSelected={(val: string) => {
                      const value = parseInt(val);
                      if (value <= filtersData.piecesHigh) {
                        const { piecesLow, ...restData } = filtersData;
                        setFiltersData({ piecesLow: value, ...restData });
                      }
                    }}
                    data={generateRangeOptions(1, 50, 1)}
                    save="value"
                    defaultOption={
                      filtersData.piecesLow
                        ? {
                            key: filtersData.piecesLow.toString(),
                            value: filtersData.piecesLow.toString(),
                          }
                        : undefined
                    }
                  />
                </View>
                <View style={tailwind`w-5/12`}>
                  <SelectList
                    placeholder="max pieces"
                    dropdownTextStyles={tailwind`text-[${theme.text}]`}
                    inputStyles={tailwind`text-[${theme.text}]`}
                    boxStyles={tailwind`${
                      theme.dark ? "" : "bg-white"
                    } border-white`}
                    maxHeight={130}
                    setSelected={(val: string) => {
                      const value = parseInt(val);
                      if (value >= filtersData.piecesLow) {
                        const { piecesHigh, ...restData } = filtersData;
                        setFiltersData({ piecesHigh: value, ...restData });
                      }
                    }}
                    data={generateRangeOptions(1, 50, 1)}
                    save="value"
                    defaultOption={
                      filtersData.piecesHigh
                        ? {
                            key: filtersData.piecesHigh.toString(),
                            value: filtersData.piecesHigh.toString(),
                          }
                        : undefined
                    }
                  />
                </View>
              </View>
            </View>
          )}
          {/* <CustomRangeSlider
            start={20000}
            end={500000}
            lowValue={filtersData.priceLow}
            highValue={filtersData.priceHigh}
            setLowValue={(value) => {
              const { priceLow, ...restData } = filtersData;
              setFiltersData({ priceLow: value, ...restData });
            }}
            setHighValue={(value) => {
              const { priceHigh, ...restData } = filtersData;
              setFiltersData({ priceHigh: value, ...restData });
            }}
            label={i18n.t("price range")}
          />
          <CustomRangeSlider
            start={10}
            end={2500}
            lowValue={filtersData.areaLow}
            highValue={filtersData.areaHigh}
            setLowValue={(value) => {
              const { areaLow, ...restData } = filtersData;
              setFiltersData({ areaLow: value, ...restData });
            }}
            setHighValue={(value) => {
              const { areaHigh, ...restData } = filtersData;
              setFiltersData({ areaHigh: value, ...restData });
            }}
            label={i18n.t("area range")}
          /> */}
          {/* Conditionally render pieces and floors inputs only for type 1
          {propertyCategories.find((cat) => cat.value === filtersData.category)
            ?.type === 1 && (
            <>
              <CustomRangeSlider
                start={1}
                end={50}
                lowValue={filtersData.piecesLow}
                highValue={filtersData.piecesHigh}
                setLowValue={(value) => {
                  const { piecesLow, ...restData } = filtersData;
                  setFiltersData({ piecesLow: value, ...restData });
                }}
                setHighValue={(value) => {
                  const { piecesHigh, ...restData } = filtersData;
                  setFiltersData({ piecesHigh: value, ...restData });
                }}
                label={i18n.t("number of pieces")}
              />
            </>
          )} */}
          <View style={tailwind`flex-row mb-6`}>
            <FiltersToggle
              title={i18n.t("garage")}
              optionOne={i18n.t("yes")}
              optionTwo={i18n.t("no")}
              currentValue={filtersData.garage}
              setValue={(value) => {
                const { garage, ...restData } = filtersData;
                setFiltersData({ garage: value, ...restData });
              }}
            />
            <FiltersToggle
              title={i18n.t("furnished")}
              optionOne={i18n.t("yes")}
              optionTwo={i18n.t("no")}
              currentValue={filtersData.furnished}
              setValue={(value) => {
                const { furnished, ...restData } = filtersData;
                setFiltersData({ furnished: value, ...restData });
              }}
            />
          </View>
        </ScrollView>
        {/* Clear and Apply Buttons */}
        <View
          style={tailwind`flex-row justify-between w-full px-4 py-3 border-t border-gray-200`}
        >
          <View style={tailwind`flex-1 ml-2`}>
            <CustomButton
              title={i18n.t("clear")}
              color={theme.primary}
              textColor="#4CBB17"
              onPress={clearFilters}
              disabled={false}
            />
          </View>
          <View style={tailwind`flex-1 mr-2`}>
            <CustomButton
              title={i18n.t("apply")}
              color="#4CBB17"
              onPress={applyFilters}
              disabled={false}
            />
          </View>
        </View>
      </View>
    </Animated.View>
  );
}

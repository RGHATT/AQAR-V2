import { View, Text, Animated, PanResponder, ScrollView } from "react-native";
import React, { useRef } from "react";
import tailwind from "twrnc";
import RadioButton from "../Input/RadioButton";
import { SelectList } from "react-native-dropdown-select-list";
import { districtData, governorateData, municipalityData } from "../constants";
import CustomInput from "../Input/CustomInput";
import CustomDropDown from "../Input/CustomDropDown";
import CustomRangeSlider from "../Input/CustomRangeSlider";
import CustomToggle from "../Input/CustomToggle";
import FiltersToggle from "../Input/FiltersToggle";
import { FiltersData } from "../../context/types";

interface IFiltersTabProps {
  filtersData: FiltersData;
  setFiltersData: (data: FiltersData) => void;
  translateY: Animated.Value;
  isOpen: boolean;
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function FiltersTab({
  setFiltersData,
  filtersData,
  translateY,
  setIsOpen,
}: IFiltersTabProps) {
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

  return (
    <Animated.View
      style={[
        tailwind`absolute  bottom-0 left-0 right-0 items-center`,
        {
          transform: [{ translateY: translateY }],
        },
      ]}
    >
      <View
        style={tailwind`flex-col items-center w-90 h-150 rounded-3xl bg-white`}
      >
        <View
          style={tailwind`w-1.5/12 my-2 h-0.5 rounded-full bg-slate-300`}
        ></View>
        <View
          style={tailwind`absolute top--2 w-12/12 my-2 h-14 rounded-full`}
          {...panResponder.panHandlers}
        ></View>
        <ScrollView contentContainerStyle={tailwind`flex-col items-center `}>
          <Text style={tailwind`mt-1 font-bold text-2xl`}>Filters</Text>
          <View style={tailwind`w-10.6/12 my-1 h-0.5 bg-slate-100`}></View>
          <View style={tailwind`h-15`}>
            <RadioButton
              selectedOption={filtersData.category}
              setSelected={(value) => {
                const { category, ...restData } = filtersData;
                setFiltersData({ category: value, ...restData });
              }}
              options={[
                { label: "Apartments", value: "option1" },
                { label: "Buildings", value: "option2" },
                { label: "Chalets", value: "option3" },
                { label: "Villas", value: "option4" },
                { label: "Shops", value: "option5" },
                { label: "Workspaces", value: "Workspace" },
              ]}
              color={"#3062C8"}
            />
          </View>
          <CustomDropDown
            label="Governorate:"
            data={governorateData}
            setSelected={(value: string) => {
              const { governorate, ...restData } = filtersData;
              setFiltersData({ governorate: value, ...restData });
            }}
          />
          <CustomDropDown
            label="Municipality:"
            data={municipalityData}
            setSelected={(value: string) => {
              const { municipality, ...restData } = filtersData;
              setFiltersData({ municipality: value, ...restData });
            }}
          />
          <CustomDropDown
            label="District:"
            data={districtData}
            setSelected={(value: string) => {
              const { district, ...restData } = filtersData;
              setFiltersData({ district: value, ...restData });
            }}
          />
          <CustomRangeSlider
            start={20000}
            end={500000}
            minRange={50000}
            step={1000}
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
            label={"Price range"}
          />
          <CustomRangeSlider
            start={10}
            end={2500}
            minRange={30}
            step={10}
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
            label={"Area range"}
          />
          <CustomRangeSlider
            start={1}
            end={50}
            minRange={5}
            step={1}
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
            label={"Number of pieces"}
          />
          <View style={tailwind`flex-row mb-6`}>
            <FiltersToggle
              title="Garage"
              optionOne="Yes"
              optionTwo="No"
              currentValue={filtersData.garage}
              setValue={(value) => {
                const { garage, ...restData } = filtersData;
                setFiltersData({ garage: value, ...restData });
              }}
            />
            <FiltersToggle
              title="Condition"
              optionOne="New"
              optionTwo="Used"
              currentValue={filtersData.isNew}
              setValue={(value) => {
                const { isNew, ...restData } = filtersData;
                setFiltersData({ isNew: value, ...restData });
              }}
            />
          </View>
        </ScrollView>
      </View>
    </Animated.View>
  );
}

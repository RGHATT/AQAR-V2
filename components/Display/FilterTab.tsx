import { View, Text, Animated, PanResponder, ScrollView } from "react-native";
import React, { useRef } from "react";
import tailwind from "twrnc";
import RadioButton from "../Input/RadioButton";
import { SelectList } from "react-native-dropdown-select-list";
import { districtData, governorateData, municipalityData } from "../constants";
import CustomInput from "../Input/CustomInput";
import CustomDropDown from "../Input/CustomDropDown";
import CustomRangeSlider from "../RangeSlider/CustomRangeSlider";
import CustomToggle from "../Input/CustomToggle";
import FiltersToggle from "../Input/FiltersToggle";

interface IFiltersTabProps {
  translateY: Animated.Value;
  isOpen: boolean;
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function FiltersTab({
  translateY,
  isOpen,
  setIsOpen,
}: IFiltersTabProps) {
  const [selected, setSelected] = React.useState("");
  const [hasGarage, setHasGarage] = React.useState(false);
  const [isNew, setIsNew] = React.useState(false);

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
            setSelected={setSelected}
          />
          <CustomDropDown
            label="Municipality:"
            data={municipalityData}
            setSelected={setSelected}
          />
          <CustomDropDown
            label="District:"
            data={districtData}
            setSelected={setSelected}
          />
          <CustomRangeSlider label={"Price range"} />
          <CustomRangeSlider label={"Area range"} />
          <CustomRangeSlider label={"Number of pieces"} />
          <View style={tailwind`flex-row mb-6`}>
            <FiltersToggle
              title="Garage"
              optionOne="Yes"
              optionTwo="No"
              currentValue={hasGarage}
              setValue={setHasGarage}
            />
            <FiltersToggle
              title="Condition"
              optionOne="New"
              optionTwo="Used"
              currentValue={isNew}
              setValue={setIsNew}
            />
          </View>
        </ScrollView>
      </View>
    </Animated.View>
  );
}

import { Icon } from "@rneui/base";
import React, { useState, useRef, useEffect } from "react";
import { View, Text, StyleSheet, PanResponder } from "react-native";
import RangeSlider from "rn-range-slider";
import tailwind from "twrnc";

interface ICustomRangeSliderProps {
  step: number;
  minRange: number;
  start: number;
  end: number;
  lowValue: number;
  highValue: number;
  setLowValue: (value: number) => void;
  setHighValue: (value: number) => void;
  label: string;
}

const CustomRangeSlider = ({
  start,
  end,
  step,
  minRange,
  lowValue,
  highValue,
  setLowValue,
  setHighValue,
  label,
}: ICustomRangeSliderProps) => {
  const handleValueChange = (low: number, high: number, byUser: boolean) => {
    if (!byUser) return;
    if (low !== lowValue) setLowValue(low);
    if (high !== highValue) setHighValue(high);
  };

  const renderThumb = (left: string) => {
    return (
      <View style={tailwind`flex-col items-center`}>
        <View
          style={tailwind`flex justify-center rounded absolute w-15 h-6 bg-[#397BFD] bottom-6.3 `}
        >
          <Text style={tailwind`text-white font-bold text-center `}>
            {left === "low" ? lowValue : highValue}
          </Text>
        </View>
        <View
          style={[
            tailwind`w-6 h-6 rounded-full border-4 border-[#397BFD] bg-white`,
          ]}
        />
      </View>
    );
  };

  const renderRail = () => {
    return (
      <View
        style={{
          flex: 1,
          height: 5,
          borderRadius: 5,
          backgroundColor: "#EEEEEE",
        }}
      />
    );
  };

  const renderRailSelected = () => {
    return (
      <View
        style={{
          height: 5,
          borderRadius: 5,
          backgroundColor: "#397BFD",
        }}
      />
    );
  };

  return (
    <View style={tailwind`flex-col h-24`}>
      <Text style={tailwind`font-bold text-lg pl-4`}>{label} </Text>
      <View style={tailwind`pt-8`}>
        <RangeSlider
          style={{ width: 300, height: 80 }}
          disableRange={false}
          min={start}
          max={end}
          step={step}
          minRange={minRange}
          onValueChanged={(low, high, byUser) =>
            handleValueChange(low, high, byUser)
          }
          renderThumb={renderThumb}
          renderRail={renderRail}
          renderRailSelected={renderRailSelected}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#ffffff",
  },
});

export default CustomRangeSlider;

import { Icon } from "@rneui/base";
import React, { useState, useRef } from "react";
import { View, Text, StyleSheet, PanResponder } from "react-native";
import RangeSlider from "rn-range-slider";
import tailwind from "twrnc";

const CustomRangeSlider = ({ label }) => {
  const [lowValue, setLowValue] = useState(0);
  const [highValue, setHighValue] = useState(50);

  const handleValueChange = (low, high) => {
    setLowValue(low);
    setHighValue(high);
  };

  const renderThumb = (left) => {
    return (
      <View style={tailwind`flex-col items-center`}>
        <View
          style={tailwind`position flex justify-center rounded absolute w-7 h-6 bottom-6.3 bg-[#397BFD]`}
        >
          <Text style={tailwind`text-white font-bold text-center`}>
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
          min={0}
          max={100}
          step={5}
          minRange={30}
          onValueChanged={(low, high) => handleValueChange(low, high)}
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

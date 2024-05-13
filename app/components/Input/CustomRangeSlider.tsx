import { Icon } from "@rneui/base";
import React, { useState, useRef, useEffect } from "react";
import { View, Text, StyleSheet, PanResponder, TextInput } from "react-native";
import RangeSlider from "rn-range-slider";
import tailwind from "twrnc";
import { useTheme } from "../../context/themeContext";

interface ICustomRangeSliderProps {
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
  lowValue,
  highValue,
  setLowValue,
  setHighValue,
  label,
}: ICustomRangeSliderProps) => {
  const { theme } = useTheme();
  return (
    <View style={tailwind`flex-col pt-2`}>
      <View style={tailwind`flex-col items-center`}>
        <Text style={tailwind`text-[${theme.text}] font-bold text-base pl-4`}>
          {label}
        </Text>
      </View>
      <View style={tailwind`flex-row items-center justify-center my-3`}>
        <TextInput
          secureTextEntry={false}
          keyboardType="numeric"
          value={lowValue !== undefined ? String(lowValue) : ""}
          onChangeText={(val) => {
            setLowValue(Number(val));
          }}
          onEndEditing={() => {
            if (Number(lowValue) < start) {
              setLowValue(start);
            }
            if (Number(lowValue) >= highValue) {
              setLowValue(highValue - 1);
            }
          }}
          style={tailwind` border-slate-400 mx-2 w-5/12 h-12 rounded-lg border	 pl-3 text-base text-[${theme.text}] bg-[${theme.primary}]`}
          placeholder={"min"}
        />
        <TextInput
          secureTextEntry={false}
          keyboardType="numeric"
          value={highValue !== undefined ? String(highValue) : ""}
          onChangeText={(val) => {
            setHighValue(Number(val));
          }}
          onEndEditing={() => {
            if (Number(highValue) <= lowValue) {
              setHighValue(lowValue + 1);
            }
            if (Number(highValue) >= end) {
              setHighValue(end);
            }
          }}
          style={tailwind`border-slate-400 mx-2 w-5/12 h-12 rounded-lg border pl-3 text-base text-[${theme.text}] bg-[${theme.primary}]`}
          placeholder={"max"}
        />
      </View>
    </View>
  );
};

export default CustomRangeSlider;

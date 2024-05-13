import { View, Text, TouchableOpacity } from "react-native";
import React from "react";
import tailwind from "twrnc";
import { useTheme } from "../../context/themeContext";

interface ICustomToggleProps {
  title: string;
  optionOne: boolean | string;
  optionTwo: boolean | string;
  currentValue: boolean | string;

  setValue: (val: boolean) => void;
}

export default function CustomToggle({
  title,
  optionOne,
  optionTwo,
  currentValue,
  setValue,
}: ICustomToggleProps) {
  const { theme } = useTheme();

  return (
    <View style={tailwind` mx-4 flex-col justify-center`}>
      <Text
        style={tailwind`self-center text-[${theme.text}] text-base font-bold`}
      >
        {title}
      </Text>
      <View style={tailwind`mt-2  flex-row`}>
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={() => {
            setValue(true);
          }}
          style={tailwind`flex items-center justify-center w-15 h-11 rounded-l-full ${
            currentValue ? "bg-[#4CBB17]" : "bg-slate-300"
          }`}
        >
          <Text
            style={tailwind`${
              currentValue ? "text-white" : "text-black"
            } font-bold text-sm`}
          >
            {optionOne}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={() => {
            setValue(false);
          }}
          style={tailwind`flex items-center justify-center w-15 h-11 rounded-r-full ${
            currentValue ? "bg-slate-300" : "bg-[#4CBB17]"
          }`}
        >
          <Text
            style={tailwind`${
              currentValue ? "text-black" : "text-white"
            } font-bold text-sm`}
          >
            {optionTwo}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

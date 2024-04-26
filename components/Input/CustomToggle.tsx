import { View, Text, TouchableOpacity } from "react-native";
import React from "react";
import tailwind from "twrnc";

interface ICustomToggleProps {
  title: string;
  optionOne: boolean | string;
  optionTwo: boolean | string;
  currentValue: boolean | string;

  setValue: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function CustomToggle({
  title,
  optionOne,
  optionTwo,
  currentValue,
  setValue,
}: ICustomToggleProps) {
  return (
    <View style={tailwind` flex-col justify-center`}>
      <Text style={tailwind`text-lg font-bold`}>{title}</Text>
      <View style={tailwind`mt-2 ml-5 flex-row`}>
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={() => {
            setValue(true);
          }}
          style={tailwind`flex items-center justify-center w-20 h-15 rounded-l-full ${
            currentValue ? "bg-[#3062C8]" : "bg-slate-300"
          }`}
        >
          <Text
            style={tailwind`${
              currentValue ? "text-white" : "text-black"
            } font-bold text-base`}
          >
            {optionOne}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={() => {
            setValue(false);
          }}
          style={tailwind`flex items-center justify-center w-20 h-15 rounded-r-full ${
            currentValue ? "bg-slate-300" : "bg-[#3062C8]"
          }`}
        >
          <Text
            style={tailwind`${
              currentValue ? "text-black" : "text-white"
            } font-bold text-base`}
          >
            {optionTwo}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

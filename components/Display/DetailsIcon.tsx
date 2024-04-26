import { View, Text } from "react-native";
import React from "react";
import { Icon } from "@rneui/base";
import tailwind from "twrnc";

interface IDetailsIcon {
  iconName: string;
  iconType: string;
  label: string;
}

export default function DetailsIcon({
  iconName,
  iconType,
  label,
}: IDetailsIcon) {
  return (
    <View style={tailwind`flex flex-row  ml-5 justify-center items-center`}>
      <View
        style={tailwind`flex items-center justify-center rounded-full w-12 h-12 bg-[#EEF4FF]`}
      >
        <Icon color="#4882FE" name={iconName} type={iconType} />
      </View>
      <Text style={tailwind`ml-2 font-bold text-base`}>{label}</Text>
    </View>
  );
}

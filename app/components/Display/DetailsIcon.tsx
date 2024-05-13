import { View, Text } from "react-native";
import React from "react";
import { Icon } from "@rneui/base";
import tailwind from "twrnc";
import { useTheme } from "../../context/themeContext";

interface IDetailsIcon {
  iconName: string;
  iconType: string;
  label: string;
  amount: string;
}

export default function DetailsIcon({
  iconName,
  iconType,
  label,
  amount,
}: IDetailsIcon) {
  const { theme } = useTheme();
  return (
    <View style={tailwind`flex flex-row  ml-5 justify-center items-center`}>
      <View style={tailwind`flex-col items-center`}>
        <View
          style={tailwind`flex items-center justify-center rounded-full w-12 h-12 bg-[${theme.primary}]`}
        >
          <Icon color="#4CBB17" name={iconName} type={iconType} />
        </View>
        <Text style={tailwind`text-[${theme.text}] font-bold`}>{label}</Text>
      </View>
      <Text style={tailwind`text-[${theme.text}] ml-2 font-bold text-base`}>
        {amount}
      </Text>
    </View>
  );
}

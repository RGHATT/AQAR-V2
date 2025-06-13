import { View, Text } from "react-native";
import React from "react";
import { Icon } from "@rneui/base";
import tailwind from "twrnc";
import { useTheme } from "../../context/themeContext";
import { IoBed, IoCarSharp, IoBan } from "react-icons/io5";

interface IPropertyFacilityProps {
  name: string;
  iconName: string;
  iconType: string;
}

export default function PropertyFacility({
  name,
  iconName,
  iconType,
}: IPropertyFacilityProps) {
  const { theme } = useTheme();

  return (
    <View
      style={tailwind`mr-5 flex flex-col items-center justify-center my-1 justify-center`}
    >
      <View
        style={tailwind`flex items-center justify-center rounded-full w-17 h-17  bg-[${theme.primary}]`}
      >
        {iconName === "bed" ? (
          <IoBed color="#4CBB17" size={30} />
        ) : iconName === "ban" ? (
          <IoBan color="#4CBB17" size={30} />
        ) : iconName === "car" ? (
          <IoCarSharp color="#4CBB17" size={30} />
        ) : (
          ""
        )}
      </View>
      <Text
        style={tailwind`text-[${theme.text}] w-25 my-1 text-center font-medium`}
      >
        {name}
      </Text>
    </View>
  );
}

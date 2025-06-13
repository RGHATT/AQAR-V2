import { View, Text } from "react-native";
import React from "react";
import { Icon } from "@rneui/base";
import tailwind from "twrnc";
import { useTheme } from "../../context/themeContext";
import { MdDoorFront, MdStairs } from "react-icons/md";
import { IoResize } from "react-icons/io5";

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
          {iconName === "door-front" ? (
            <MdDoorFront color="#4CBB17" size={30} />
          ) : iconName === "stairs" ? (
            <MdStairs color="#4CBB17" size={30} />
          ) : iconName === "resize-full-screen" ? (
            <IoResize color="#4CBB17" size={30} />
          ) : (
            ""
          )}
        </View>
        <Text style={tailwind`text-[${theme.text}] font-bold`}>{label}</Text>
      </View>
      <Text style={tailwind`text-[${theme.text}] ml-2 font-bold text-base`}>
        {amount}
      </Text>
    </View>
  );
}

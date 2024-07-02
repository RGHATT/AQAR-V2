import {
  View,
  Text,
  TouchableOpacity,
  GestureResponderEvent,
} from "react-native";
import React from "react";
import tailwind from "twrnc";

interface ICustomButtonProps {
  title: string;
  color: string;
  onPress: ((event: GestureResponderEvent) => void) | undefined;
  disabled: boolean;
}

export default function CustomButton({
  title,
  color,
  onPress,
  disabled,
}: ICustomButtonProps) {
  return (
    <View style={tailwind`w-10/12 max-w-100 mt-3`}>
      <TouchableOpacity
        disabled={disabled}
        activeOpacity={0.9}
        style={tailwind`rounded-full flex flex-col items-center justify-center  w-full h-12 bg-[${color}]`}
        accessibilityLabel="Learn more about this purple button"
        onPress={onPress}
      >
        <Text style={tailwind`text-center text-lg text-white font-bold`}>
          {title}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

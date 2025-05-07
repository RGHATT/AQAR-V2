import {
  View,
  Text,
  TouchableOpacity,
  GestureResponderEvent,
} from "react-native";
import React from "react";
import tailwind from "twrnc";
import { useTheme } from "../../context/themeContext";

interface ICustomButtonProps {
  title: string;
  color: string;
  onPress: ((event: GestureResponderEvent) => void) | undefined;
  disabled: boolean;
  textColor?: string;
}

export default function CustomButton({
  title,
  color,
  textColor,
  onPress,
  disabled,
}: ICustomButtonProps) {
  const { theme } = useTheme();
  const appliedTextColor = textColor || theme.primary;

  return (
    <View style={tailwind`w-10/12 mt-3`}>
      <TouchableOpacity
        disabled={disabled}
        activeOpacity={0.9}
        style={tailwind`rounded-full flex flex-col items-center justify-center  w-full h-12 bg-[${color}]`}
        accessibilityLabel={title}
        onPress={onPress}
      >
        <Text
          style={tailwind`text-center text-lg font-bold text-[${appliedTextColor}]`}
        >
          {title}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

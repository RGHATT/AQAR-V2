import {
  View,
  Text,
  TextInput,
  NativeSyntheticEvent,
  TextInputTextInputEventData,
  KeyboardTypeOptions,
} from "react-native";
import React from "react";
import tailwind from "twrnc";
import { useTheme } from "../../context/themeContext";

interface ICustomInputProps {
  secureTextEntry: boolean;
  keyboardType: KeyboardTypeOptions | undefined;
  placeholder: string;
  label: string;
  value: string | number;
  OnChangeText: ((text: string) => void) | undefined;
  isIncorrect: boolean;
  multiline?: boolean;
}

export default function CustomInput({
  secureTextEntry,
  keyboardType,
  value,
  OnChangeText,
  placeholder,
  label,
  isIncorrect = true,
  multiline = false,
}: ICustomInputProps) {
  const { theme } = useTheme();
  return (
    <View style={tailwind`m-2 w-10/12 items-center justify-center `}>
      <Text
        style={tailwind`text-[${theme.text}] self-start pl-3 pb-1 text-lg font-bold	`}
      >
        {label}
      </Text>
      <TextInput
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}
        value={value !== undefined ? String(value) : ""}
        onChangeText={OnChangeText}
        style={tailwind`${
          isIncorrect ? "border-[#FF5733]" : "border-slate-400"
        } rounded-lg border p-2 w-full pl-4 text-base text-[${
          theme.text
        }] bg-[${theme.primary}] ${
          multiline
            ? "h-24 text-left" // Taller height for multiline
            : "h-12" // Default height for single-line
        }`}
        placeholder={placeholder}
        placeholderTextColor={theme.text}
        multiline={multiline} // Enable multiline
        textAlignVertical={multiline ? "top" : "center"}
      />
    </View>
  );
}

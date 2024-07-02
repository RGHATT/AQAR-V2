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
}

export default function CustomInput({
  secureTextEntry,
  keyboardType,
  value,
  OnChangeText,
  placeholder,
  label,
  isIncorrect = true,
}: ICustomInputProps) {
  const { theme } = useTheme();
  return (
    <View style={tailwind`m-2 w-10/12 max-w-100 items-center justify-center `}>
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
        }  rounded-full border p-2	h-12 w-full pl-4 text-base text-[${
          theme.text
        }] bg-[${theme.primary}]`}
        placeholder={placeholder}
        placeholderTextColor={theme.text}
      />
    </View>
  );
}

import {
  View,
  Text,
  TextInput,
  NativeSyntheticEvent,
  TextInputTextInputEventData,
} from "react-native";
import React from "react";
import tailwind from "twrnc";

interface ICustomInputProps {
  placeholder: string;
  label: string;
  value: string;
  OnChangeText: ((text: string) => void) | undefined;
  isIncorrect: boolean;
}

export default function CustomInput({
  value,
  OnChangeText,
  placeholder,
  label,
  isIncorrect = true,
}: ICustomInputProps) {
  return (
    <View style={tailwind`m-2 w-10/12 items-center justify-center `}>
      <Text style={tailwind`self-start pb-1 text-lg font-bold	`}>{label}</Text>
      <TextInput
        value={value}
        onChangeText={OnChangeText}
        style={tailwind`${
          isIncorrect ? "border-slate-400" : "border-[#FF5733]"
        }  rounded border	h-12 w-full pl-3 text-base bg-white`}
        placeholder={placeholder}
      />
    </View>
  );
}

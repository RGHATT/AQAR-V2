import { View, Text, TouchableOpacity } from "react-native";
import React from "react";
import tailwind from "twrnc";
import Ionicons from "react-native-vector-icons/Ionicons";

export default function ImagePickerButton() {
  return (
    <View style={tailwind`w-3.2/12 m-1.5 aspect-square`}>
      <TouchableOpacity
        activeOpacity={0.9}
        style={tailwind`rounded-xl flex shadow flex-col items-center justify-center  w-full h-full bg-slate-200`}
        accessibilityLabel="Learn more about this purple button"
      >
        <Ionicons name="image" size={25} color="green" />
      </TouchableOpacity>
    </View>
  );
}

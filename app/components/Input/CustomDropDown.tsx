import { View, Text } from "react-native";
import React from "react";
import tailwind from "twrnc";
import { SelectList } from "react-native-dropdown-select-list";

export default function CustomDropDown({ label, setSelected, data }: any) {
  return (
    <View
      style={tailwind`flex flex-row my-2 justify-start w-10/12 items-center`}
    >
      <Text style={tailwind`w-30 text-center font-bold text-lg`}>{label}</Text>
      <View style={tailwind` w-40`}>
        <SelectList
          setSelected={(val: string) => setSelected(val)}
          data={data}
          save="value"
        />
      </View>
    </View>
  );
}

import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";
import tailwind from "twrnc";

interface IRadioButtonProps {
  options: { label: string; value: string }[];
  color: string;
}

const RadioButton = ({ options, color }: IRadioButtonProps) => {
  const [selectedOption, setSelectedOption] = useState("");

  const handleSelect = (value: string) => {
    setSelectedOption(value);
  };

  return (
    <View style={tailwind`flex-1 my-2 items-center justify-center`}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {options.map((option) => (
          <TouchableOpacity
            activeOpacity={0.9}
            key={option.value}
            style={tailwind` flex justify-center items-center `}
            onPress={() => handleSelect(option.value)}
          >
            <View
              style={tailwind`
               mx-2 
               shadow
               shadow-black	
              rounded-xl
              aspect-4/1.5 w-22
              justify-center items-center
              ${
                option.value === selectedOption
                  ? `bg-slate-400`
                  : `bg-[${color}]`
              }`}
            >
              <Text style={tailwind`  text-white font-bold text-center `}>
                {option.label}
              </Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  radioButton: {
    marginHorizontal: 5,
    marginVertical: 10,
  },
  radioCircle: {
    height: 24,
    width: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#000",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },
  selectedRb: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: "#000",
  },
  radioText: {
    fontSize: 16,
    color: "#000",
  },
});

export default RadioButton;

import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";
import tailwind from "twrnc";

interface IRadioButtonProps {
  selectedOption: string;
  options: { label: string; value: string }[];
  color: string;
  setSelected: (val: string) => void;
}

const RadioButton = ({
  setSelected,
  selectedOption,
  options,
  color,
}: IRadioButtonProps) => {
  const { t, i18n } = useTranslation();

  return (
    <View style={tailwind`flex-1 my-2 items-center justify-center`}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {options.map((option) => (
          <TouchableOpacity
            activeOpacity={0.9}
            key={option.value}
            style={tailwind` flex justify-center items-center `}
            onPress={() => setSelected(option.value)}
          >
            <View
              style={tailwind`
               mx-2 
               shadow
               shadow-black	
              rounded-xl
              aspect-4/1.5 w-20
              justify-center items-center
              ${
                option.value === selectedOption
                  ? `bg-[${color}]`
                  : `bg-slate-400`
              }`}
            >
              <Text
                style={tailwind` text-sm text-white font-bold text-center `}
              >
                {t(option.label.trim())}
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

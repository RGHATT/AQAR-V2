import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Dimensions,
} from "react-native";
import tailwind from "twrnc";
import i18n from "../../i18n/I18n";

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
  // Get screen width

  return (
    <View style={tailwind` flex-row items-center justify-center my-2`}>
      {options.map((option) => (
        <TouchableOpacity
          key={option.value}
          style={tailwind`mx-2`}
          onPress={() => setSelected(option.value)}
          activeOpacity={0.9}
        >
          <View
            style={tailwind`
            shadow
            shadow-black
            rounded-xl
            h-8 w-22
            justify-center items-center
            ${
              option.value === selectedOption ? `bg-[${color}]` : `bg-slate-400`
            }
          `}
          >
            <Text style={tailwind`text-sm text-white font-bold text-center`}>
              {i18n.t(option.label.trim())}
            </Text>
          </View>
        </TouchableOpacity>
      ))}
    </View>
  );
};

export default RadioButton;

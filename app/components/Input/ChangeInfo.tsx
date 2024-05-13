import {
  View,
  Text,
  Modal,
  Button,
  TouchableOpacity,
  TextInput,
  ActivityIndicator,
  KeyboardTypeOptions,
} from "react-native";
import React from "react";
import tailwind from "twrnc";
import CustomInput from "./CustomInput";
import { useTranslation } from "react-i18next";
import { useTheme } from "../../context/themeContext";

interface IChangeInfoProps {
  onlyNumbersInput: boolean;
  errorMessage: string;
  isLoading: boolean;
  OnSubmit: () => void;
  onChangeText: ((text: string) => void) | undefined;
  textValue: string;
  inputPlaceholder: string;
  titleText: string;
  modalVisible: boolean;
  setModalVisible: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function ChangeInfo({
  onlyNumbersInput,
  errorMessage,
  isLoading,
  OnSubmit,
  onChangeText,
  textValue,
  inputPlaceholder,
  titleText,
  modalVisible,
  setModalVisible,
}: IChangeInfoProps) {
  const { t } = useTranslation();
  const {theme} = useTheme();
  return (
    <Modal animationType="fade" transparent={true} visible={modalVisible}>
      <View
        style={tailwind`flex-1  justify-center items-center bg-opacity-50 bg-gray-900`}
      >
        <View
          style={tailwind`bg-[${theme.background}] flex-col justify-center items-center w-85 h-55 p-4 rounded-2xl`}
        >
          <Text
            style={tailwind`text-lg text-[${theme.text}] font-bold text-xl mb-4 mt-3`}
          >
            {titleText}
          </Text>
          <TextInput
            keyboardType={
              onlyNumbersInput ? "numeric" : ("default" as KeyboardTypeOptions)
            }
            value={textValue}
            onChangeText={onChangeText}
            style={tailwind`${
              true ? "border-slate-400" : "border-[#FF5733]"
            }  rounded border	h-12 w-full mb-3 px-3 text-base bg-white `}
            placeholder={inputPlaceholder}
          />
          {isLoading && <ActivityIndicator />}
          {errorMessage !== "" ? (
            <Text style={tailwind`font-bold text-base text-[#FF5733]`}>
              {errorMessage}
            </Text>
          ) : (
            <></>
          )}
          <View
            style={tailwind`flex-row items-center justify-center w-80 h-20`}
          >
            <TouchableOpacity
              disabled={isLoading}
              activeOpacity={0.6}
              style={tailwind`flex items-center justify-center bg-[#4CBB17] w-5/12 h-6/12 mx-1 rounded-lg`}
              onPress={() => {
                OnSubmit();
              }}
            >
              <Text style={tailwind` text-[${theme.text}] font-semibold`}>
                {t("submit")}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              disabled={isLoading}
              activeOpacity={0.6}
              style={tailwind`flex items-center justify-center bg-[#4CBB17] w-5/12 h-6/12 mx-1  rounded-lg`}
              onPress={() => setModalVisible(false)}
            >
              <Text style={tailwind`text-[${theme.text}] font-semibold`}>
                {t("cancel")}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

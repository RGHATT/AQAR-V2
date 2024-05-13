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

interface IConfirmationModalProps {
  errorMessage: string;
  isLoading: boolean;
  OnSubmit: () => void;
  titleText: string;
  modalVisible: boolean;
  setModalVisible: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function ConfirmationModal({
  errorMessage,
  isLoading,
  OnSubmit,
  titleText,
  modalVisible,
  setModalVisible,
}: IConfirmationModalProps) {
    const { theme } = useTheme();

  const { t } = useTranslation();
  return (
    <Modal animationType="fade" transparent={true} visible={modalVisible}>
      <View
        style={tailwind`flex-1  justify-center items-center bg-opacity-50 bg-gray-900`}
      >
        <View
          style={tailwind`bg-[${theme.background}] flex-col justify-center items-center w-85 h-50 p-4 rounded-3xl`}
        >
          <Text
            style={tailwind`text-lg text-[${theme.text}] text-center font-bold text-xl mb-4 mt-3`}
          >
            {titleText}
          </Text>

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
              style={tailwind`flex items-center justify-center bg-[${theme.iconPrimary}] w-5/12 h-6/12 mx-1 rounded-lg`}
              onPress={() => {
                OnSubmit();
              }}
            >
              <Text style={tailwind`text-white font-semibold`}>{t("yes")}</Text>
            </TouchableOpacity>
            <TouchableOpacity
              disabled={isLoading}
              activeOpacity={0.6}
              style={tailwind`flex items-center justify-center bg-[${theme.iconPrimary}] w-5/12 h-6/12 mx-1  rounded-lg`}
              onPress={() => setModalVisible(false)}
            >
              <Text style={tailwind`text-white font-semibold`}>
                {t("cancel")}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

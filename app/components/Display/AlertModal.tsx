import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import React from "react";
import tailwind from "twrnc";
import { useTranslation } from "react-i18next";

interface IAlertModalProps {
  OnSubmit: () => void;
  titleText: string;
  modalVisible: boolean;
}

export default function AlertModal({
  OnSubmit,
  titleText,
  modalVisible,
}: IAlertModalProps) {
  const { t } = useTranslation();
  return (
    <Modal animationType="fade" transparent={true} visible={modalVisible}>
      <View
        style={tailwind`flex-1  justify-center items-center bg-opacity-50 bg-gray-900`}
      >
        <View
          style={tailwind`bg-white flex-col justify-center items-center w-9/12 h-30 p-4 rounded-3xl`}
        >
          <Text
            style={tailwind`text-lg text-center font-bold text-xl mb-2 mt-3`}
          >
            {titleText}
          </Text>

          <View
            style={tailwind`flex-row items-center justify-center w-80 h-20`}
          >
            <TouchableOpacity
              activeOpacity={0.6}
              style={tailwind`flex items-center justify-center bg-[#4CBB17] w-5/12 h-6/12 mx-1 rounded-lg`}
              onPress={() => {
                OnSubmit();
              }}
            >
              <Text style={tailwind`text-white font-semibold`}>{t("ok")}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

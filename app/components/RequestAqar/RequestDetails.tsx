import { View, Text, Image, Animated, TouchableOpacity } from "react-native";
import React from "react";
import tailwind, { useAppColorScheme } from "twrnc";
import ImagePickerButton from "../Input/ImagePickerButton";
import { Icon } from "@rneui/themed";
import { FiltersData } from "../../context/types";
import { useTranslation } from "react-i18next";
import { useTheme } from "../../context/themeContext";

interface IRequestDetailsProps {
  data: FiltersData;
  navigationObj: any;
}

export default function RequestDetails({
  data,
  navigationObj,
}: IRequestDetailsProps) {

  const { theme } = useTheme();

  const { t ,i18n} = useTranslation();
  return (
    <View
      style={tailwind`flex flex-col justify-center items-center w-full h-32`}
    >
      <TouchableOpacity
        style={tailwind`flex flex-row justify-center items-center pl-1  bg-[${theme.primary}] w-full h-full`}
        activeOpacity={0.9}
        onPress={() => {
          //   navigationObj.navigate("PropertyDetails", { name: "Jane" });
        }}
        // This allows TouchableOpacity to respond to touch events
      >
        <View
          style={tailwind`flex items-center mx-2  justify-center  w-3.5/12 h-full `}
        >
          <Icon
            name="villa"
            color={theme.iconPrimary}
            size={50}
            type="MaterialIcons"
          />
        </View>
        <View
          style={tailwind`flex flex-col w-5/12 mt-5 h-full justify-start items-start`}
        >
          {i18n.language == "en" ? (
            <Text
              style={tailwind`font-bold text-[${theme.text}] text-base mb-1`}
            >
              {`${t(data.category)} ${t("request")}`}
            </Text>
          ) : (
            <Text
              style={tailwind`font-bold text-[${theme.text}] text-base mb-1`}
            >
              {`${t("request")} ${t(data.category)}`}
            </Text>
          )}
          <View style={tailwind`flex flex-col`}>
            <View style={tailwind`flex-row items-center`}>
              <Icon
                name="resize-sharp"
                size={20}
                color={theme.iconPrimary}
                type="ionicon"
              />
              <Text
                style={tailwind`text-center text-[${theme.text}] text-base mr-1.5 ml-0.3  font-semibold`}
              >
                {data.areaLow}
              </Text>
              <Text
                style={tailwind`text-center text-[${theme.text}] text-base mr-1.5 ml-0.3  font-semibold`}
              >
                -
              </Text>
              <Text
                style={tailwind`text-center text-[${theme.text}] text-base mr-1.5 ml-0.3  font-semibold`}
              >
                {data.areaHigh}
              </Text>
            </View>
            <View style={tailwind`flex-row items-center`}>
              <Icon
                name="door-front"
                size={20}
                color={theme.iconPrimary}
                type="MaterialIcons"
              />
              <Text
                style={tailwind`text-center text-[${theme.text}] text-base mr-1.5 ml-0.3  font-semibold`}
              >
                {data.piecesLow}
              </Text>
              <Text
                style={tailwind`text-center text-[${theme.text}] text-base mr-1.5 ml-0.3  font-semibold`}
              >
                -
              </Text>
              <Text
                style={tailwind`text-center text-[${theme.text}] text-base mr-1.5 ml-0.3  font-semibold`}
              >
                {data.piecesHigh}
              </Text>
            </View>
          </View>
          <View style={tailwind`flex flex-row items-center mt-1`}>
            <Text style={tailwind`text-xs text-[${theme.text}]`}>
              {data.governorate}-{data.municipality}-{data.district}
            </Text>
          </View>
        </View>
        <View
          style={tailwind`w-3.5/12 h-full flex flex-col justify-center items-center mr-3`}
        >
          <Text style={tailwind`font-bold text-[${theme.text}] text-base`}>
            {`${data.priceLow}$ `}
          </Text>
          <Text style={tailwind`font-bold text-[${theme.text}] text-base`}>
            -
          </Text>
          <Text style={tailwind`font-bold text-[${theme.text}] text-base`}>
            {`${data.priceHigh}$ `}
          </Text>
        </View>
      </TouchableOpacity>
    </View>
  );
}

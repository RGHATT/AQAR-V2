import { View, Text, ActivityIndicator } from "react-native";
import React, { useEffect, useState } from "react";
import tw from "twrnc";
import PropertyDetails from "../components/Display/PropertyDetails";
import {
  setFavoritedPropertyData,
  getPropertiesFromIDs,
} from "../context/actions/propertiesActions";
import { useSelector } from "react-redux";
import { PropertyData, User } from "../context/types";
import { useDispatch } from "react-redux";
import { useTranslation } from "react-i18next";
import { useTheme } from "../context/themeContext";

const FavouritesScreen = ({ navigation }: any) => {
  const userData = useSelector((state: any) => state.auth).user as User;
  const favoritesData = useSelector((state: any) => state.data)
    .favorites as PropertyData[];
  const { t } = useTranslation();
  const dispatch = useDispatch<any>();
  const { theme } = useTheme();

  useEffect(() => {
    dispatch(
      setFavoritedPropertyData(userData.favorites, (error) => {
        console.error(error);
      })
    );
  }, [dispatch]);

  if (favoritesData == undefined) {
    return (
      <View
        style={tw`flex-1 flex-col justify-center items-center w-full h-full bg-[${theme.background}]`}
      >
        <ActivityIndicator size={40} />
      </View>
    );
  }

  return (
    <View style={tw`flex-col w-full h-full bg-[${theme.background}]`}>
      <View style={tw`pl-5 pt-5 pb-3`}>
        <Text style={tw`text-[${theme.text}] font-bold text-2xl`}>
          {t("favorites")}
        </Text>
      </View>
      <View
        style={tw`w-11/12 self-center h-0.5 rounded-full bg-slate-300`}
      ></View>
      <View style={tw`flex-col`}>
        {favoritesData.map((val, index) => (
          <View key={index} style={tw`my-3`}>
            <PropertyDetails propertyData={val} navigationObj={navigation} />
          </View>
        ))}
      </View>
    </View>
  );
};

export default FavouritesScreen;

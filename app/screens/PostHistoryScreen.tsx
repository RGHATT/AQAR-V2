import {
  View,
  Text,
  ActivityIndicator,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import React, { useEffect, useState } from "react";
import { PropertyData } from "../context/types";
import { getOwnerProperties } from "../context/actions/propertiesActions";
import tailwind from "twrnc";
import PropertyDetails from "../components/Display/PropertyDetails";
import { Icon } from "@rneui/base";
import { useTranslation } from "react-i18next";
import { useTheme } from "../context/themeContext";

export default function PostHistoryScreen({ route, navigation }: any) {
  const { uid }: { uid: string } = route.params;
  const [propertyData, setPropertyData] = useState<PropertyData[]>();
  const { t } = useTranslation();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    async function fetchData() {
      const data = await getOwnerProperties(uid);
      setPropertyData(data);
    }
    fetchData();
  }, []);

  useEffect(() => {
    console.log(propertyData);
  }, [propertyData]);

  if (propertyData == null) {
    return <ActivityIndicator />;
  }

  return (
    <View
      style={tailwind`flex-col items-center w-full h-full bg-[${theme.background}]`}
    >
      <View style={tailwind`flex-row items-center self-start p-3`}>
        <TouchableOpacity
          onPress={() => {
            navigation.goBack();
          }}
          style={tailwind`mx-2 mr-5`}
        >
          <Icon
            size={30}
            name="arrow-back-outline"
            type="ionicon"
            color={theme.iconPrimary}
          />
        </TouchableOpacity>
        <Text style={tailwind`font-bold text-[${theme.text}] text-2xl`}>
          {t("post history")}
        </Text>
      </View>
      <ScrollView style={tailwind``}>
        {propertyData?.map((data, index) => (
          <View key={index} style={tailwind`my-2`}>
            <PropertyDetails navigationObj={navigation} propertyData={data} />
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

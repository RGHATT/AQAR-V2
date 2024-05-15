import { View, Text, ActivityIndicator, ScrollView } from "react-native";
import React, { useEffect, useState } from "react";
import tw from "twrnc";
import { PropertyData } from "../../context/types";
import AdminPropertyDetails from "./AdminPropertyDetails";
import { useSelector } from "react-redux";
import { useTheme } from "../../context/themeContext";

export default function PendingPosts({ navigation }: any) {
  const allData = useSelector((state: any) => state.admin).data;
  const [pendingData, setPendingData] = useState<PropertyData[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { theme } = useTheme();
  useEffect(() => {
    if (allData == null) return;
    setIsLoading(true);
    const result = allData.filter((data: PropertyData) => data.pending == true);
    setPendingData(result);
    setIsLoading(false);
  }, [allData]);

  if (isLoading) {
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
      <ScrollView>
        <View style={tw`flex-col`}>
          {pendingData.map((val, index) => (
            <View key={index} style={tw`my-3`}>
              <AdminPropertyDetails
                propertyData={val}
                navigationObj={navigation}
              />
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

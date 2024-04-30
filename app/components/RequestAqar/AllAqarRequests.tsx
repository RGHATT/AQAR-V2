import { View, Text, ScrollView } from "react-native";
import React from "react";
import tailwind from "twrnc";
import RequestDetails from "./RequestDetails";
import { useSelector } from "react-redux";
import { FiltersData } from "../../context/types";

export default function AllRequests({ navigation }) {
  const requestsData = useSelector((state: any) => state.requests)
    .myRequests as FiltersData[];

  return (
    <ScrollView>
      <View style={tailwind`flex-col w-full h-full`}>
        {requestsData.map((data, index) => (
          <View key={index} style={tailwind`my-3`}>
            <RequestDetails data={data} navigationObj={navigation} />
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

import { View, Text } from "react-native";
import React from "react";
import tailwind from "twrnc";
import RequestDetails from "./RequestDetails";

export default function AllRequests({ navigation }) {
  return (
    <View style={tailwind`flex-col w-full h-full`}>
      <View style={tailwind`my-3`}>
        <RequestDetails navigationObj={navigation} />
      </View>
      <View style={tailwind`my-3`}>
        <RequestDetails navigationObj={navigation} />
      </View>
    </View>
  );
}

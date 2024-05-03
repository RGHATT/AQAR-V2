import { View, Text, ActivityIndicator } from "react-native";
import React from "react";
import tw from "twrnc";
import CustomButton from "../components/Input/CustomButton";
import { Icon } from "@rneui/base";
import AllRequests from "../components/RequestAqar/AllAqarRequests";
import AddRequest from "../components/RequestAqar/AddAqarRequest";
import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs";

export default function RequestAqarScreen() {
  const TopTab = createMaterialTopTabNavigator();

  const requestsName = "My Requests";
  const addRequestName = "Add Request";

  return (
    <TopTab.Navigator
      initialRouteName={requestsName}
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ focused, color }) => {
          let iconName: string = "";
          let iconType: string = "";
          let rn = route.name;

          switch (rn) {
            case requestsName:
              iconName = focused ? "menu" : "menu";
              iconType = "ionicon";
              break;
            case addRequestName:
              iconName = focused ? "add-circle" : "add-circle-outline";
              iconType = "ionicon";

              break;
          }

          return <Icon name={iconName} type={iconType} color="#4CBB17" />;
        },
        indicatorStyle: {
          backgroundColor: "#4CBB17",
        },
        tabBarLabelStyle: {
          paddingBottom: 12,
          fontSize: 10,
          fontWeight: "bold",
        },
        tabBarStyle: {
          paddingBottom: 5,
          paddingTop: 5,
          height: 65,
        },
      })}
    >
      <TopTab.Screen name={addRequestName} component={AddRequest} />
      <TopTab.Screen name={requestsName} component={AllRequests} />
    </TopTab.Navigator>
  );
}

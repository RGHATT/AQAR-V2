import { View, Text, ActivityIndicator } from "react-native";
import React from "react";
import tw from "twrnc";
import CustomButton from "../components/Input/CustomButton";
import { Icon } from "@rneui/base";
import AllRequests from "../components/RequestAqar/AllAqarRequests";
import AddRequest from "../components/RequestAqar/AddAqarRequest";
import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs";
import { useTranslation } from "react-i18next";
import { useTheme } from "../context/themeContext";

export default function RequestAqarScreen() {
  const TopTab = createMaterialTopTabNavigator();
  const { t } = useTranslation();
  const requestsName = t("my requests");
  const addRequestName = t("add request");
  const { theme } = useTheme();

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

          return (
            <Icon name={iconName} type={iconType} color={theme.iconPrimary} />
          );
        },
        indicatorStyle: {
          backgroundColor: "#4CBB17",
        },
        tabBarLabelStyle: {
          paddingBottom: 12,
          fontSize: 10,
          fontWeight: "bold",
          color: `${theme.dark ? theme.text : "#808080"}`,
        },
        tabBarStyle: {
          paddingBottom: 5,
          paddingTop: 5,
          height: 65,
          backgroundColor: `${theme.navigatorBackground}`,
        },
      })}
    >
      <TopTab.Screen name={addRequestName} component={AddRequest} />
      <TopTab.Screen name={requestsName} component={AllRequests} />
    </TopTab.Navigator>
  );
}

import { View, Text, ActivityIndicator } from "react-native";
import React from "react";
import tw from "twrnc";
import CustomButton from "../components/Input/CustomButton";
import AllRequests from "../components/RequestAqar/AllAqarRequests";
import AddRequest from "../components/RequestAqar/AddAqarRequest";
import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs";
import { useTheme } from "../context/themeContext";
import i18n from "../i18n/I18n";

// React Icons
import { IoMenu } from "react-icons/io5";
import { IoAddCircle, IoAddCircleOutline } from "react-icons/io5";

export default function RequestAqarScreen() {
  const TopTab = createMaterialTopTabNavigator();
  const requestsName = i18n.t("my requests");
  const addRequestName = i18n.t("add request");
  const { theme } = useTheme();

  return (
    <TopTab.Navigator
      initialRouteName={requestsName}
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ focused }) => {
          let iconElement: JSX.Element = <></>;

          switch (route.name) {
            case requestsName:
              iconElement = (
                <IoMenu size={20} color={theme.iconPrimary} />
              );
              break;
            case addRequestName:
              iconElement = focused ? (
                <IoAddCircle size={20} color={theme.iconPrimary} />
              ) : (
                <IoAddCircleOutline size={20} color={theme.iconPrimary} />
              );
              break;
          }

          return iconElement;
        },
        indicatorStyle: {
          backgroundColor: "#4CBB17",
        },
        tabBarLabelStyle: {
          paddingBottom: 12,
          fontSize: 10,
          fontWeight: "bold",
          color: theme.dark ? theme.text : "#808080",
        },
        tabBarStyle: {
          paddingBottom: 5,
          paddingTop: 5,
          height: 65,
          backgroundColor: theme.navigatorBackground,
        },
      })}
    >
      <TopTab.Screen name={addRequestName} component={AddRequest} />
      <TopTab.Screen name={requestsName} component={AllRequests} />
    </TopTab.Navigator>
  );
}

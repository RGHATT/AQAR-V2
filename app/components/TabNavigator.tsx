import * as React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { View, Text } from "react-native";
// Screens
import HomeScreen from "../screens/HomeScreen";
import AddAqarScreen from "../screens/AddAqarScreen";
import RequestAqarScreen from "../screens/RequestAqarScreen";
import ProfileScreen from "../screens/ProfileScreen";
import FavouritesScreen from "../screens/FavouritesScreen";
import AdminScreen from "../screens/AdminScreen";
import { useSelector } from "react-redux";
import { User } from "../context/types";
import { useTheme } from "../context/themeContext";
import i18n from "../i18n/I18n";

// Icons
import { BsHeart, BsHeartFill, BsPerson, BsPersonFill } from "react-icons/bs";
import { IoHomeOutline, IoHome, IoMenuOutline, IoMenu } from "react-icons/io5";
import { RiAddCircleLine, RiAddCircleFill } from "react-icons/ri";
import { IoSettingsOutline, IoSettings } from "react-icons/io5";

const Tab = createBottomTabNavigator();

export default function TabNavigator() {
  const userData = useSelector((state: any) => state.auth).user as User;
  const { theme } = useTheme();
  const adminName = "admin";
  const homeName = "home";
  const addAqarName = "add aqar";
  const requestAqarName = "request aqar";
  const profileName = "profile";
  const favouritesName = "favorites";

  return (
    <Tab.Navigator
      initialRouteName={homeName}
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ focused, size }) => {
          let IconComponent: JSX.Element = <></>;
          let label = "";

          switch (route.name) {
            case homeName:
              IconComponent = focused ? (
                <IoHome size={size} color={theme.iconPrimary} />
              ) : (
                <IoHomeOutline size={size} color={theme.iconPrimary} />
              );
              label = i18n.t("home");
              break;
            case addAqarName:
              IconComponent = focused ? (
                <RiAddCircleFill size={size} color={theme.iconPrimary} />
              ) : (
                <RiAddCircleLine size={size} color={theme.iconPrimary} />
              );
              label = i18n.t("add aqar");
              break;
            case requestAqarName:
              IconComponent = focused ? (
                <IoMenu size={size} color={theme.iconPrimary} />
              ) : (
                <IoMenuOutline size={size} color={theme.iconPrimary} />
              );
              label = i18n.t("request aqar");
              break;
            case favouritesName:
              IconComponent = focused ? (
                <BsHeartFill size={size} color={theme.iconPrimary} />
              ) : (
                <BsHeart size={size} color={theme.iconPrimary} />
              );
              label = i18n.t("favorites");
              break;
            case profileName:
              IconComponent = focused ? (
                <BsPersonFill size={size} color={theme.iconPrimary} />
              ) : (
                <BsPerson size={size} color={theme.iconPrimary} />
              );
              label = i18n.t("profile");
              break;
            case adminName:
              IconComponent = focused ? (
                <IoSettings size={size} color={theme.iconPrimary} />
              ) : (
                <IoSettingsOutline size={size} color={theme.iconPrimary} />
              );
              label = i18n.t("admin");
              break;
          }

          return (
            <View
              style={{
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              {IconComponent}
              <Text
                style={{
                  marginTop: 3,
                  textAlign: "center",
                  width: 70,
                  fontSize: 10,
                  fontWeight: "bold",
                  color: focused ? theme.text : "#808080",
                }}
              >
                {label}
              </Text>
            </View>
          );
        },
        tabBarLabel: () => null,
        tabBarStyle: {
          paddingBottom: 5,
          paddingTop: 5,
          height: 65,
          backgroundColor: theme.navigatorBackground,
        },
      })}
    >
      <Tab.Screen name={homeName} component={HomeScreen} />
      <Tab.Screen name={favouritesName} component={FavouritesScreen} />
      <Tab.Screen name={addAqarName} component={AddAqarScreen} />
      <Tab.Screen name={requestAqarName} component={RequestAqarScreen} />
      <Tab.Screen name={profileName} component={ProfileScreen} />
      {userData?.isAdmin && (
        <Tab.Screen name={adminName} component={AdminScreen} />
      )}
    </Tab.Navigator>
  );
}

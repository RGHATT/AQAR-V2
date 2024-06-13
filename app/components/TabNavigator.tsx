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
import Icon from "react-native-vector-icons/Ionicons";

// Screen names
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
        tabBarIcon: ({ focused, color, size }) => {
          let iconName = "";
          let label = "";
          let rn = route.name;

          switch (rn) {
            case homeName:
              iconName = focused ? "home" : "home-outline";
              label = i18n.t("home");
              break;
            case addAqarName:
              iconName = focused ? "add-circle" : "add-circle-outline";
              label = i18n.t("add aqar");
              break;
            case requestAqarName:
              iconName = focused ? "menu" : "menu-outline";
              label = i18n.t("request aqar");
              break;
            case favouritesName:
              iconName = focused ? "heart" : "heart-outline";
              label = i18n.t("favorites");
              break;
            case profileName:
              iconName = focused ? "person" : "person-outline";
              label = i18n.t("profile");
              break;
            case adminName:
              iconName = focused ? "settings" : "settings-outline";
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
              <Icon name={iconName} size={size} color={theme.iconPrimary} />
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
        tabBarLabel: () => null, // This ensures the default label doesn't render
        tabBarStyle: {
          paddingBottom: 5,
          paddingTop: 5,
          height: 65,

          backgroundColor: `${theme.navigatorBackground}`,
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

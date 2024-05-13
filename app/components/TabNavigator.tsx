import * as React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Icon } from "@rneui/themed";

// Screens
import HomeScreen from "../screens/HomeScreen";
import AddAqarScreen from "../screens/AddAqarScreen";
import RequestAqarScreen from "../screens/RequestAqarScreen";
import ProfileScreen from "../screens/ProfileScreen";
import FavouritesScreen from "../screens/FavouritesScreen";
import AdminScreen from "../screens/AdminScreen";
import { useSelector } from "react-redux";
import { User } from "../context/types";
import tailwind, { useAppColorScheme } from "twrnc";
import { useTranslation } from "react-i18next";
import { useTheme } from "../context/themeContext";

//Screen names

const Tab = createBottomTabNavigator();

export default function TabNavigator() {
  const userData = useSelector((state: any) => state.auth).user as User;

  const { t } = useTranslation();
  // Update colorScheme state when theme changes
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
          let iconName: string = "";
          let iconType: string = "";
          let rn = route.name;

          switch (rn) {
            case homeName:
              iconName = focused ? "home" : "home-outline";
              iconType = "ionicon";
              break;
            case addAqarName:
              iconName = focused ? "add-circle" : "add-circle-outline";
              iconType = "ionicon";

              break;
            case requestAqarName:
              iconName = focused ? "menu" : "menu-outline";
              iconType = "ionicon";

              break;
            case favouritesName:
              iconName = focused ? "heart" : "heart-outline";
              iconType = "ionicon";

              break;
            case profileName:
              iconName = focused ? "person" : "person-outline";
              iconType = "ionicon";

              break;
            case adminName:
              iconName = focused ? "settings" : "settings-outline";
              iconType = "ionicon";

              break;
          }

          return (
            <Icon
              name={iconName}
              type={iconType}
              size={size}
              color={theme.iconPrimary}
            />
          );
        },
        tabBarLabelStyle: {
          paddingBottom: 10,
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
      <Tab.Screen
        options={{ tabBarLabel: t("home") }}
        name={homeName}
        component={HomeScreen}
      />
      <Tab.Screen
        options={{ tabBarLabel: t("favorites") }}
        name={favouritesName}
        component={FavouritesScreen}
      />
      <Tab.Screen
        options={{ tabBarLabel: t("add aqar") }}
        name={addAqarName}
        component={AddAqarScreen}
      />
      <Tab.Screen
        options={{ tabBarLabel: t("request aqar") }}
        name={requestAqarName}
        component={RequestAqarScreen}
      />
      <Tab.Screen
        options={{ tabBarLabel: t("profile") }}
        name={profileName}
        component={ProfileScreen}
      />
      {userData?.isAdmin ? (
        <Tab.Screen
          options={{ tabBarLabel: t("admin") }}
          name={adminName}
          component={AdminScreen}
        />
      ) : (
        <></>
      )}
    </Tab.Navigator>
  );
}

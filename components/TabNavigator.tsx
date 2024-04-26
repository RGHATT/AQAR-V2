import * as React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Icon } from "@rneui/themed";

// Screens
import HomeScreen from "../app/screens/HomeScreen";
import AddAqarScreen from "../app/screens/AddAqarScreen";
import RequestAqarScreen from "../app/screens/RequestAqarScreen";
import ProfileScreen from "../app/screens/ProfileScreen";
import FavouritesScreen from "../app/screens/FavouritesScreen";

//Screen names
const homeName = "Home";
const addAqarName = "Add Aqar";
const requestAqarName = "Request Aqar";
const profileName = "Profile";
const favouritesName = "Favorites";
const Tab = createBottomTabNavigator();

export default function TabNavigator() {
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
          }

          return (
            <Icon name={iconName} type={iconType} size={size} color={color} />
          );
        },
        tabBarLabelStyle: {
          paddingBottom: 10,
          fontSize: 10,
          fontWeight: "bold",
        },
        tabBarStyle: { paddingBottom: 5, paddingTop: 5, height: 65 },
      })}
    >
      <Tab.Screen name={homeName} component={HomeScreen} />
      <Tab.Screen name={favouritesName} component={FavouritesScreen} />
      <Tab.Screen name={addAqarName} component={AddAqarScreen} />
      <Tab.Screen name={requestAqarName} component={RequestAqarScreen} />
      <Tab.Screen name={profileName} component={ProfileScreen} />
    </Tab.Navigator>
  );
}

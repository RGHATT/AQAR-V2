import { View, Text, ActivityIndicator } from "react-native";
import React, { useEffect, useState } from "react";
import tw from "twrnc";
import CustomButton from "../components/Input/CustomButton";
import { Icon } from "@rneui/base";
import AllRequests from "../components/RequestAqar/AllAqarRequests";
import AddRequest from "../components/RequestAqar/AddAqarRequest";
import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs";
import PendingPosts from "../components/Admin/PendingPosts";
import ApprovedPosts from "../components/Admin/ApprovedPosts";
import DeclinedPosts from "../components/Admin/DeclinedPosts";
import { adminGetAllPropertyData } from "../context/actions/adminActions";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import { useTranslation } from "react-i18next";

export default function AdminScreen() {
  const TopTab = createMaterialTopTabNavigator();
  const [isLoading, setIsLoading] = useState(false);
  const { t } = useTranslation();
  const pendingName = t("pending posts");
  const approvedName = t("approved posts");
  const declinedName = t("declined posts");

  const allPropertiesData = useSelector((state: any) => state.admin).data;

  const dispatch = useDispatch<any>();

  useEffect(() => {
    setIsLoading(true);
    dispatch(adminGetAllPropertyData((error) => console.error(error)));
    setIsLoading(false);
  }, []);
  if (isLoading) {
    return (
      <View
        style={tw`flex-1 flex-col justify-center items-center w-full h-full bg-[#F9F9F9]`}
      >
        <ActivityIndicator size={40} />
      </View>
    );
  }

  return (
    <TopTab.Navigator
      initialRouteName={pendingName}
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ focused, color }) => {
          let iconName: string = "";
          let iconType: string = "";
          let rn = route.name;

          switch (rn) {
            case pendingName:
              iconName = focused ? "menu" : "menu";
              iconType = "ionicon";
              break;
            case approvedName:
              iconName = focused ? "add-circle" : "add-circle-outline";
              iconType = "ionicon";

              break;
            case declinedName:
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
      <TopTab.Screen
        initialParams={{ allData: allPropertiesData }}
        name={pendingName}
        component={PendingPosts}
      />
      <TopTab.Screen
        initialParams={{ allData: allPropertiesData }}
        name={approvedName}
        component={ApprovedPosts}
      />
      <TopTab.Screen
        initialParams={{ allData: allPropertiesData }}
        name={declinedName}
        component={DeclinedPosts}
      />
    </TopTab.Navigator>
  );
}

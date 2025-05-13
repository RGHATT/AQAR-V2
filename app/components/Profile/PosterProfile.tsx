import { View, Text, Image, TouchableOpacity, Linking } from "react-native";
import React from "react";
import tailwind from "twrnc";
import { Icon } from "@rneui/base";
import { useSelector } from "react-redux";
import { User } from "../../context/types";
import { useTheme } from "../../context/themeContext";
import i18n from "../../i18n/I18n";

interface IposterProfileProps {
  userData: User | undefined;
  navigation: any;
}

export default function PosterProfile({
  navigation,
  userData,
}: IposterProfileProps) {
  const { theme } = useTheme();
  function handleCallOwner() {
    if (userData == undefined) return;
    const phoneUrl = `tel:${userData.phoneNumber}`;
    Linking.openURL(phoneUrl);
  }

  function handleMessageOwner() {
    if (userData == undefined) return;
    const whatsappUrl = `whatsapp://send?phone=+216${userData.phoneNumber}`;
    Linking.openURL(whatsappUrl);
  }
  if (userData == undefined) return;

  return (
    <View
      style={tailwind`flex flex-row justify-start items-center w-10/10 h-18 bg-[${theme.primary}] rounded-full `}
    >
      <TouchableOpacity
        onPress={() => {
          navigation.navigate("PostHistory", { uid: userData.id });
        }}
        activeOpacity={0.9}
      >
        <View style={tailwind`flex flex-row items-center`}>
          <Image
            style={tailwind`aspect-1 w-18 rounded-full`}
            source={{
              uri: userData.pfp,
            }}
          />
          <View style={tailwind`ml-4 h-full`}>
            <Text
              style={tailwind`text-[${theme.text}] font-bold text-lg h-6 p-0 mt-4`}
            >
              {userData.displayName}
            </Text>
            <Text
              style={tailwind`text-[${theme.text}] font-400 text-slate-500 text-base h-5 p-0  mb-5`}
            >
              {i18n.t("owner")}
            </Text>
          </View>
        </View>
      </TouchableOpacity>

      <View
        style={tailwind`flex-row items-center ml-auto mr-4 h-full justify-center  w-3/12`}
      >
        <View style={tailwind`flex flex-row items-center justify-center mx-2`}>
          <TouchableOpacity
            onPress={() => {
              handleCallOwner();
            }}
            activeOpacity={0.9}
            style={tailwind`flex justify-center `}
          >
            <Icon size={25} name="call" type="ionicon" color="#4CBB17" />
          </TouchableOpacity>
        </View>

        <View style={tailwind`flex flex-row items-center justify-center ml-2`}>
          <TouchableOpacity
            onPress={() => {
              handleMessageOwner();
            }}
            activeOpacity={0.9}
            style={tailwind`flex justify-center `}
          >
            <Icon
              size={25}
              name="logo-whatsapp"
              type="ionicon"
              color="#4CBB17"
            />
          </TouchableOpacity>
        </View>

        <View style={tailwind`flex flex-row items-center justify-center ml-2`}>
          <TouchableOpacity
            onPress={() => {
              navigation.navigate("Chat", {
                userId: userData.id,
                userName: userData.displayName || userData.email,
              });
            }}
            activeOpacity={0.9}
            style={tailwind`flex justify-center `}
          >
            <Icon
              size={25}
              name="chatbubble-outline"
              type="ionicon"
              color="#4CBB17"
            />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

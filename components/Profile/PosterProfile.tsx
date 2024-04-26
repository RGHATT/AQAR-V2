import { View, Text, Image, TouchableOpacity } from "react-native";
import React from "react";
import tailwind from "twrnc";
import { Icon } from "@rneui/base";

export default function PosterProfile() {
  return (
    <View
      style={tailwind`flex flex-row justify-start items-center w-10.8/12 h-20 bg-[#EEF4FF] rounded-full `}
    >
      <TouchableOpacity activeOpacity={0.9}>
        <View style={tailwind`flex flex-row items-center`}>
          <Image
            style={tailwind`aspect-1 w-19 rounded-full`}
            source={{
              uri: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=2787&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            }}
          />
          <View style={tailwind`ml-5 h-full`}>
            <Text style={tailwind`font-bold text-lg mb-auto mt-3`}>
              Poster Name
            </Text>
            <Text
              style={tailwind`font-400 text-slate-500 text-base mt-auto mb-5`}
            >
              Owner
            </Text>
          </View>
        </View>
      </TouchableOpacity>
      <View
        style={tailwind`flex flex-row items-center justify-center ml-auto  h-full`}
      >
        <TouchableOpacity
          activeOpacity={0.9}
          style={tailwind`flex justify-center w-25 h-20`}
        >
          <Icon size={35} name="call" type="ionicons" color="#4882FE" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

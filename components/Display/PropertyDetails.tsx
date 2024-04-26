import { View, Text, Image, Animated, TouchableOpacity } from "react-native";
import React from "react";
import tailwind from "twrnc";
import ImagePickerButton from "../Input/ImagePickerButton";
import { Icon } from "@rneui/themed";

interface IPropertyDetailsProps {
  navigationObj: any;
}

export default function PropertyDetails({
  navigationObj,
}: IPropertyDetailsProps) {
  return (
    <View
      style={tailwind`flex flex-col justify-center items-center w-full h-32`}
    >
      <TouchableOpacity
        style={tailwind`flex flex-row justify-center items-center pl-1 bg-white w-full h-full`}
        activeOpacity={0.9}
        onPress={() => {
          navigationObj.navigate("PropertyDetails", { name: "Jane" });
        }}
        // This allows TouchableOpacity to respond to touch events
      >
        <View
          style={tailwind`flex items-center mx-2  justify-center  w-3.5/12 h-full `}
        >
          <Image
            style={tailwind`aspect-1 w-full bg-slate-500 rounded-lg`}
            source={{
              uri: "https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=800",
            }}
          />
        </View>
        <View
          style={tailwind`flex flex-col w-5/12 mt-5 h-full justify-start items-start`}
        >
          <Text style={tailwind`font-bold text-lg mb-1`}>
            Big house for sale!
          </Text>
          <View style={tailwind`flex flex-row`}>
            <Icon
              name="house"
              size={20}
              color={"#3062C8"}
              type="MaterialIcons"
            />
            <Text
              style={tailwind`text-center text-base mr-1.5 ml-0.3  font-semibold`}
            >
              2
            </Text>
            <Icon
              name="bathroom"
              size={20}
              color={"#3062C8"}
              type="MaterialIcons"
            />
            <Text
              style={tailwind`text-center text-base mr-1.5 ml-0.3  font-semibold`}
            >
              2
            </Text>
            <Icon name="bed" size={20} color={"#3062C8"} type="MaterialIcons" />
            <Text
              style={tailwind`text-center text-base mr-1.5 ml-0.3  font-semibold`}
            >
              2
            </Text>
            <Icon
              name="door-front"
              size={20}
              color={"#3062C8"}
              type="MaterialIcons"
            />
            <Text
              style={tailwind`text-center text-base mr-1.5 ml-0.3  font-semibold`}
            >
              2
            </Text>
          </View>
          <View style={tailwind`flex flex-row items-center mt-8`}>
            <Icon
              name="location-pin"
              size={20}
              color={"#3062C8"}
              type="MaterialIcons"
            />
            <Text
              style={tailwind`text-center text-sm mr-1.5 ml-0.3  font-semibold`}
            >
              123 street baga area
            </Text>
          </View>
        </View>
        <View
          style={tailwind`w-3.5/12 h-full flex flex-col justify-center items-center`}
        >
          <TouchableOpacity
            activeOpacity={0.8}
            style={tailwind`flex justify-center ml-auto bg-[#EEF4FF] rounded-full w-12 h-12 mr-9`}
          >
            <Icon size={30} name="heart" type="ionicon" color="#4882FE" />
          </TouchableOpacity>
          <Text style={tailwind`font-bold mt-3 mr-3 text-2xl`}>55000$</Text>
        </View>
      </TouchableOpacity>
    </View>
  );
}

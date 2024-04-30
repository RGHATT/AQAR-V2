import { View, Text, Image, Animated, TouchableOpacity } from "react-native";
import React from "react";
import tailwind from "twrnc";
import ImagePickerButton from "../Input/ImagePickerButton";
import { Icon } from "@rneui/themed";
import { FiltersData } from "../../context/types";

interface IRequestDetailsProps {
  data: FiltersData;
  navigationObj: any;
}

export default function RequestDetails({
  data,
  navigationObj,
}: IRequestDetailsProps) {
  return (
    <View
      style={tailwind`flex flex-col justify-center items-center w-full h-32`}
    >
      <TouchableOpacity
        style={tailwind`flex flex-row justify-center items-center pl-1 bg-white w-full h-full`}
        activeOpacity={0.9}
        onPress={() => {
          //   navigationObj.navigate("PropertyDetails", { name: "Jane" });
        }}
        // This allows TouchableOpacity to respond to touch events
      >
        <View
          style={tailwind`flex items-center mx-2  justify-center  w-3.5/12 h-full `}
        >
          <Icon name="villa" size={50} type="MaterialIcons" />
        </View>
        <View
          style={tailwind`flex flex-col w-5/12 mt-5 h-full justify-start items-start`}
        >
          <Text style={tailwind`font-bold text-lg mb-1`}>
            {`${data.category} request on 2/2/2024`}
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
          <View style={tailwind`flex flex-row items-center mt-8`}></View>
        </View>
        <View
          style={tailwind`w-3.5/12 h-full flex flex-col justify-center items-center`}
        >
          <Text style={tailwind`font-bold mr-3 text-xl`}>
            {`${data.priceLow}$ `}
          </Text>
          <Text style={tailwind`font-bold  mr-3 text-xl`}>{`-`}</Text>
          <Text style={tailwind`font-bold mr-3 text-xl`}>
            {`${data.priceHigh}$ `}
          </Text>
        </View>
      </TouchableOpacity>
    </View>
  );
}

import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import React from "react";
import tailwind from "twrnc";
import CustomCarousel from "../../components/Display/CustomCarousel";
import { Icon } from "@rneui/base";
import MapLocationPointer from "../../components/Map/MapLocationPointer";
import DetailsIcon from "../../components/Display/DetailsIcon";
import PosterProfile from "../../components/Profile/PosterProfile";
import PropertyFacility from "../../components/Display/PropertyFacility";
import CustomRangeSlider from "../../components/RangeSlider/CustomRangeSlider";

export default function PropertyDetailsScreen({ navigation }: any) {
  return (
    <ScrollView>
      <View style={tailwind`flex flex-col items-center bg-white`}>
        <View style={tailwind`flex flex-row items-center w-full`}>
          <TouchableOpacity
            onPress={() => {
              navigation.goBack();
            }}
            style={tailwind`ml-3.5 mt-1`}
          >
            <Icon
              size={30}
              name="arrow-back-outline"
              type="ionicon"
              color="#4882FE"
            />
          </TouchableOpacity>
          <Text style={tailwind` font-bold text-2xl ml-5	my-3`}>
            Property Details
          </Text>
        </View>
        <CustomCarousel />
        <View style={tailwind`w-full`}>
          <Text style={tailwind` font-bold text-3xl text-start ml-5	mt-2 mb-1`}>
            Modernica Apartment
          </Text>
        </View>
        <View style={tailwind`flex flex-row items-center w-full`}>
          <View
            style={tailwind`flex items-center justify-center  w-3/12 aspect-6/2 rounded-lg bg-[#EEF4FF] ml-5	`}
          >
            <Text
              style={tailwind` font-bold text-sm text-center text-blue-500`}
            >
              Apartment
            </Text>
          </View>
          <View
            style={tailwind`flex items-center justify-center  w-3/12 aspect-6/2 rounded-lg bg-[#EEF4FF] ml-2	`}
          >
            <Text
              style={tailwind` font-bold text-base text-center text-blue-500`}
            >
              2500$
            </Text>
          </View>
          <TouchableOpacity
            activeOpacity={0.8}
            style={tailwind`flex justify-center ml-auto bg-[#EEF4FF] rounded-full w-12 h-12 mr-7`}
          >
            <Icon size={30} name="heart" type="ionicon" color="#4882FE" />
          </TouchableOpacity>
        </View>
        <View style={tailwind`flex flex-row w-full items-center  my-2`}>
          <DetailsIcon iconName="bed" iconType="ionicon" label="2" />
          <DetailsIcon iconName="shower" iconType="fontawesome" label="2" />
          <DetailsIcon
            iconName="resize-full-screen"
            iconType="entypo"
            label="200m"
          />
        </View>
        <View style={tailwind`w-10.6/12 my-1 h-0.5 bg-slate-100`}></View>

        <View style={tailwind`w-full px-6`}>
          <Text style={tailwind`font-bold text-2xl`}>Description :</Text>
          <Text style={tailwind`text-slate-600 py-2`}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed eget
            leo in nisl laoreet vestibulum ut in ante. Nulla auctor non sem vel
            blandit. Curabitur semper felis quis augue maximus condimentum.
          </Text>
        </View>
        <View style={tailwind`flex flex-col w-full px-6`}>
          <Text style={tailwind`font-bold text-2xl`}>Facilities: </Text>
          <View
            style={tailwind`flex flex-row items-center justify-start w-full`}
          >
            <PropertyFacility name="Garage" iconName="car" iconType="ionicon" />
            <PropertyFacility
              name="Electricity"
              iconName="electric-bolt"
              iconType="materialicon"
            />
            <PropertyFacility
              name="Water"
              iconName="water"
              iconType="ionicon"
            />
          </View>
        </View>
        <View style={tailwind`w-10.6/12 my-2 mt-4 h-0.5 bg-slate-100`}></View>

        <View style={tailwind`flex justify-center items-center w-full`}>
          <View
            style={tailwind`flex flex-row w-11/12 items-center justify-start`}
          >
            <Icon size={25} color={"#4882FE"} name="location" type="ionicon" />
            <Text style={tailwind`font-medium text-base`}>
              123 address address address address
            </Text>
          </View>

          <View
            style={tailwind`flex-1 w-11/12 bg-black mt-2 h-50 overflow-hidden rounded-lg `}
          >
            <MapLocationPointer
              locationData={{
                latitude: 36.841051634371716,
                longitude: 10.207817343980363,
                latitudeDelta: 0.05,
                longitudeDelta: 0.05,
              }}
            />
          </View>
        </View>

        <View
          style={tailwind`mt-2 mb-3 flex items-center justify-center w-full `}
        >
          <PosterProfile />
        </View>
      </View>
    </ScrollView>
  );
}

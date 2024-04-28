import { View, Text } from "react-native";
import React, { useEffect } from "react";
import tw from "twrnc";
import PropertyDetails from "../components/Display/PropertyDetails";

const FavouritesScreen = ({ navigation }) => {


  
  useEffect(() => {}, []);

  return (
    <View style={tw`flex-col w-full h-full bg-[#F9F9F9]`}>
      <View style={tw`pl-5 pt-5 pb-3`}>
        <Text style={tw`font-bold text-2xl`}> Favorites</Text>
      </View>
      <View
        style={tw`w-11/12 self-center h-0.5 rounded-full bg-slate-300`}
      ></View>
      <View style={tw`flex-col`}>
        <View style={tw`my-3`}>
          <PropertyDetails navigationObj={navigation} />
        </View>
        <View style={tw`my-3`}>
          <PropertyDetails navigationObj={navigation} />
        </View>
      </View>
    </View>
  );
};

export default FavouritesScreen;

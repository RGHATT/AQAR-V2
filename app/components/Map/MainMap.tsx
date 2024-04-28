import { Image, Text, TouchableOpacity, View, StyleSheet } from "react-native";
import React, { useEffect, useState, Component, useRef } from "react";
import MapView, {
  MapPressEvent,
  Marker,
  MarkerPressEvent,
  PROVIDER_GOOGLE,
  PanDragEvent,
} from "react-native-maps";
import * as Location from "expo-location";
import { useNavigation } from "expo-router";
import { INITIAL_REGION } from "../constants";
import { MarkerData } from "../../context/types";
import { Colors } from "react-native/Libraries/NewAppScreen";
import { Icon } from "@rneui/themed";
import { styled } from "nativewind";
import tailwind from "twrnc";

interface IMapProps {
  markers: MarkerData[];
  onMarkerPress: (event: MarkerPressEvent, marker: MarkerData) => void;
  onMapPress: (event: PanDragEvent) => void;
}

export default function MainMap({
  markers,
  onMarkerPress,
  onMapPress,
}: IMapProps) {
  const navigation = useNavigation();

  return (
    <MapView
      onPanDrag={onMapPress}
      style={tailwind`w-full h-full `}
      provider={PROVIDER_GOOGLE}
      initialRegion={INITIAL_REGION}
      showsUserLocation={true}
      showsMyLocationButton={false}
      mapPadding={{ top: 0, right: 0, bottom: 0, left: 0 }}
    >
      {markers.map((marker: MarkerData, index) => (
        <Marker
          key={index}
          coordinate={marker}
          onPress={(event) => onMarkerPress(event, marker)}
          description={"This is a marker in React Natve"}
        >
          <View style={tailwind`flex-col items-center justify-center`}>
            <Image source={require("../../../assets/marker.png")}></Image>
            <Text
              style={tailwind`font-bold absolute justify-center pb-3 text-center text-white`}
            >
              {marker.propertyData.price}
            </Text>
          </View>
        </Marker>
      ))}
    </MapView>
  );
}

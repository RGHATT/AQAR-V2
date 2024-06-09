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
import { useTheme } from "../../context/themeContext";
import { darkMapStyle, lightMapStyle } from "./mapStyles";

interface IMapProps {
  isSatellite: boolean;
  markers: MarkerData[];
  onMarkerPress: (event: MarkerPressEvent, marker: MarkerData) => void;
  onMapPress: (event: PanDragEvent) => void;
  mapRef: any;
}

export default function MainMap({
  isSatellite,
  markers,
  onMarkerPress,
  onMapPress,
  mapRef,
}: IMapProps) {
  const navigation = useNavigation();
  // State to store the map type
  const { theme } = useTheme();
  // Effect to update map type when isSatellite prop changes

  return (
    <MapView
      customMapStyle={theme.dark ? darkMapStyle : lightMapStyle}
      ref={mapRef}
      mapType={isSatellite ? "satellite" : "standard"}
      onPanDrag={onMapPress}
      style={[tailwind`w-full h-full `]}
      provider={PROVIDER_GOOGLE}
      initialRegion={INITIAL_REGION}
      showsUserLocation={true}
      mapPadding={{ top: 50, right: 0, bottom: 0, left: 0 }}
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
            <View
              style={tailwind`flex-row items-center pb-3 justify-center absolute`}
            >
              <Text
                style={tailwind`text-sm font-bold  justify-center  text-center text-white`}
              >
                {marker.propertyData.price}
              </Text>
              <Text
                style={tailwind`text-xs font-bold  justify-center  text-center text-white`}
              >
                {" TND"}
              </Text>
            </View>
          </View>
        </Marker>
      ))}
    </MapView>
  );
}

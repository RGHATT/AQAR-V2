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
import { MarkerData, PropertyType } from "../../types/Types";
import { Colors } from "react-native/Libraries/NewAppScreen";
import { Icon } from "@rneui/themed";
import { styled } from "nativewind";
import tailwind from "twrnc";

interface IMapProps {
  markers: MarkerData[];
  onMarkerPress: (event: MarkerPressEvent, marker: MarkerData) => void;
  onMapPress: (event: PanDragEvent) => void;
}

export default function Map({ markers, onMarkerPress, onMapPress }: IMapProps) {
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
      {markers.map((marker, index) => (
        <Marker
          key={index}
          coordinate={marker}
          onPress={(event) => onMarkerPress(event, marker)}
          description={"This is a marker in React Natve"}
        >
          <View style={tailwind`"flex-1 items-center justify-center"`}>
            <Image source={require("../../assets/marker.png")}></Image>
            <Text
              style={{
                fontWeight: "bold",
                position: "absolute",
                justifyContent: "center",
                paddingBottom: 11,
                textAlign: "center",
                color: Colors.white,
              }}
            >
              {marker.price}
            </Text>
          </View>
        </Marker>
      ))}
    </MapView>
  );
}

import { View, Image, Text } from "react-native";
import React from "react";
import MapView, { Marker, PROVIDER_GOOGLE } from "react-native-maps";
import tailwind from "twrnc";

interface IMapLocationPointerProps {
  locationData: {
    latitude: number;
    longitude: number;
    latitudeDelta: number;
    longitudeDelta: number;
  };
}

export default function MapLocationPointer({locationData}: IMapLocationPointerProps) {

  return (
    <MapView
      scrollEnabled={false}
      style={tailwind`w-full h-full `}
      provider={PROVIDER_GOOGLE}
      moveOnMarkerPress={false}
      toolbarEnabled={false}
      zoomEnabled={false}
      initialRegion={locationData}
      mapPadding={{ top: 0, right: 0, bottom: 0, left: 0 }}
    >
      <Marker
        key={0}
        coordinate={locationData}
        description={"This is a marker in React Natve"}
      />
    </MapView>
  );
}

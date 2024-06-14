import React, { useState, useCallback, useMemo } from "react";
import {
  Image,
  Text,
  TouchableOpacity,
  StyleSheet,
  GestureResponderEvent,
} from "react-native";
import { GoogleMap, OverlayView, useJsApiLoader } from "@react-google-maps/api";
import { useNavigation } from "expo-router";
import { INITIAL_REGION } from "../constants";
import { MarkerData } from "../../context/types";
import { useTheme } from "../../context/themeContext";
import { darkMapStyle, lightMapStyle } from "./mapStyles";
import tailwind from "twrnc";

interface IMapProps {
  isSatellite: boolean;
  markers: MarkerData[];
  onMarkerPress: (event: GestureResponderEvent, marker: MarkerData) => void;
  onMapPress: () => void;
  setMap: React.Dispatch<React.SetStateAction<google.maps.Map | undefined>>;
}

export default function MainMap({
  isSatellite,
  markers,
  onMarkerPress,
  onMapPress,
  setMap,
}: IMapProps) {
  const navigation = useNavigation();
  const { theme } = useTheme();
  const [mapRef, setMapRef] = useState<google.maps.Map | null>(null);

  const mapStyle = theme.dark ? darkMapStyle : lightMapStyle;

  const INITIAL_CENTER = {
    lat: INITIAL_REGION.latitude,
    lng: INITIAL_REGION.longitude,
  };

  const { isLoaded } = useJsApiLoader({
    id: "google-map-script",
    googleMapsApiKey: "AIzaSyBMoaTD_y9c5WudLW4yoYLhpv4CL3HBDEg",
  });

  const handleLoad = useCallback(
    (map: google.maps.Map) => {
      setMap(map);
      setMapRef(map);
    },
    [setMap]
  );

  const memoizedMarkers = useMemo(
    () =>
      markers.map((marker: MarkerData, index) => (
        <OverlayView
          key={index}
          position={{ lat: marker.latitude, lng: marker.longitude }}
          mapPaneName={OverlayView.OVERLAY_MOUSE_TARGET}
          getPixelPositionOffset={(width, height) => ({
            x: -(width / 2),
            y: -height,
          })}
        >
          <TouchableOpacity
            activeOpacity={0.9}
            style={tailwind`flex-col justify-center items-center`}
            onPress={(event) => onMarkerPress(event, marker)}
          >
            <Image
              source={require("../../../assets/marker.png")}
              style={tailwind`aspect-1 h-8`}
            />
            <Text
              style={tailwind`text-[11px] text-nowrap w-22 font-bold bottom-3.5 absolute text-center text-white`}
            >
              {marker.propertyData.price + " TND"}
            </Text>
          </TouchableOpacity>
        </OverlayView>
      )),
    [markers, onMarkerPress]
  );

  return isLoaded ? (
    <GoogleMap
      mapContainerStyle={{ width: "100%", height: "100%" }}
      options={{
        minZoom: 6,
        styles: mapStyle,
        mapTypeId: isSatellite ? "satellite" : "roadmap",
        disableDefaultUI: true, // Disable all default UI
        mapTypeControl: false, // Hide map type control (satellite/street view)
        zoomControl: false, // Hide zoom controls
        fullscreenControl: false, // Hide fullscreen control
        streetViewControl: false, // Hide street view control
        draggable: true, // Disable map dragging
        scrollwheel: true, // Disable scroll to zoom
        disableDoubleClickZoom: true, // Disable double click to zoom
      }}
      zoom={8}
      onLoad={handleLoad}
      onDragEnd={onMapPress}
      center={INITIAL_CENTER}
    >
      {memoizedMarkers}
    </GoogleMap>
  ) : (
    <Text>Loading...</Text>
  );
}

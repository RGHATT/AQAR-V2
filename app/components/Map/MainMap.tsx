import React, { useCallback, useMemo, useState } from "react";
import { Image, Text, TouchableOpacity, View, Platform } from "react-native";
import { GoogleMap, OverlayView, useJsApiLoader } from "@react-google-maps/api";
import MapView, {
  Marker,
  PROVIDER_GOOGLE,
  MapPressEvent,
  MarkerPressEvent,
} from "react-native-maps";
import { useNavigation } from "expo-router";
import { INITIAL_REGION } from "../constants";
import { MarkerData } from "../../context/types";
import { useTheme } from "../../context/themeContext";
import { darkMapStyle, lightMapStyle } from "./mapStyles";
import tailwind from "twrnc";

interface IMapProps {
  isSatellite: boolean;
  markers: MarkerData[];
  onMarkerPress: (event: any, marker: MarkerData) => void;
  onMapPress: (coordinates?: { latitude: number; longitude: number }) => void;
  setMap: React.MutableRefObject<any>;
}

export default function MainMap({
  isSatellite,
  markers = [],
  onMarkerPress,
  onMapPress,
  setMap,
}: IMapProps) {
  const navigation = useNavigation();
  const { theme } = useTheme();
  const [mapRef, setMapRef] = useState<any>(null);

  const mapStyle = theme.dark ? darkMapStyle : lightMapStyle;

  // Load Google Maps API for web
  const { isLoaded } =
    Platform.OS === "web"
      ? useJsApiLoader({
          id: "google-map-script",
          googleMapsApiKey: "AIzaSyBMoaTD_y9c5WudLW4yoYLhpv4CL3HBDEg", // Replace with your valid API key
        })
      : { isLoaded: true };

  const handleLoad = useCallback(
    (map: any) => {
      setMap.current = map;
      setMapRef(map);
    },
    [setMap]
  );

  // Handle map press for mobile
  const handleMapPressMobile = useCallback(
    (event: MapPressEvent) => {
      const { latitude, longitude } = event.nativeEvent.coordinate;
      onMapPress({ latitude, longitude });
    },
    [onMapPress]
  );

  // Handle map drag end for web
  const handleMapPressWeb = useCallback(() => {
    if (mapRef) {
      const center = mapRef.getCenter();
      const latitude = center.lat();
      const longitude = center.lng();
      onMapPress({ latitude, longitude });
    } else {
      onMapPress();
    }
  }, [onMapPress, mapRef]);

  const memoizedMarkers = useMemo(() => {
    return markers.map((marker: MarkerData, index) => {
      const markerContent = (
        <View style={tailwind`flex-col items-center justify-center`}>
          <Image
            source={require("../../../assets/marker.png")}
            style={tailwind`aspect-1 h-8`}
          />
          <Text
            style={tailwind`text-[11px] text-nowrap w-22 font-bold bottom-3.5 absolute text-center text-white`}
          >
            {marker.propertyData.price + " TND"}
          </Text>
        </View>
      );

      if (Platform.OS === "web") {
        return (
          <OverlayView
            key={index}
            position={{ lat: marker.latitude, lng: marker.longitude }}
            mapPaneName={OverlayView.OVERLAY_MOUSE_TARGET}
            getPixelPositionOffset={(width, height) => ({
              x: -(width / 2), // Center horizontally
              y: -height, // Anchor at bottom of markerContent
            })}
          >
            <TouchableOpacity
              activeOpacity={0.9}
              style={tailwind`flex-col items-center justify-center`}
              onPress={(event) => onMarkerPress(event, marker)}
            >
              {markerContent}
            </TouchableOpacity>
          </OverlayView>
        );
      } else {
        return (
          <Marker
            key={index}
            coordinate={{
              latitude: marker.latitude,
              longitude: marker.longitude,
            }}
            onPress={(event) => onMarkerPress(event, marker)}
            anchor={{ x: 0.5, y: 1 }} // Anchor at bottom center of markerContent
          >
            {markerContent}
          </Marker>
        );
      }
    });
  }, [markers, onMarkerPress]);

  if (Platform.OS === "web" && !isLoaded) {
    return <Text>Loading...</Text>;
  }

  return Platform.OS === "web" ? (
    <GoogleMap
      mapContainerStyle={{ width: "100%", height: "100%" }}
      options={{
        minZoom: 6,
        styles: mapStyle,
        mapTypeId: isSatellite ? "satellite" : "roadmap",
        disableDefaultUI: true,
        mapTypeControl: false,
        zoomControl: false,
        fullscreenControl: false,
        streetViewControl: false,
        draggable: true,
        scrollwheel: true,
        disableDoubleClickZoom: true,
      }}
      zoom={8}
      onLoad={handleLoad}
      onDragEnd={handleMapPressWeb}
      center={{
        lat: INITIAL_REGION.latitude,
        lng: INITIAL_REGION.longitude,
      }}
    >
      {memoizedMarkers}
    </GoogleMap>
  ) : (
    <MapView
      ref={handleLoad}
      customMapStyle={mapStyle}
      mapType={isSatellite ? "satellite" : "standard"}
      onPress={handleMapPressMobile}
      style={tailwind`w-full h-full`}
      provider={PROVIDER_GOOGLE}
      initialRegion={{
        latitude: INITIAL_REGION.latitude,
        longitude: INITIAL_REGION.longitude,
        latitudeDelta: INITIAL_REGION.latitudeDelta,
        longitudeDelta: INITIAL_REGION.longitudeDelta,
      }}
      minZoomLevel={6}
      showsUserLocation={true}
      mapPadding={{ top: 50, right: 0, bottom: 0, left: 0 }}
      zoomEnabled={true}
      scrollEnabled={true}
      zoomTapEnabled={false}
      zoomControlEnabled={false}
      rotateEnabled={false}
    >
      {memoizedMarkers}
    </MapView>
  );
}

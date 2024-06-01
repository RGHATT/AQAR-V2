import {
  Image,
  Text,
  TouchableOpacity,
  View,
  StyleSheet,
  Modal,
} from "react-native";
import React, {
  useEffect,
  useState,
  Component,
  useRef,
  useCallback,
} from "react";
import * as Location from "expo-location";
import { useNavigation } from "expo-router";
import { INITIAL_REGION } from "../constants";
import { GoogleMap, OverlayView, useJsApiLoader } from "@react-google-maps/api";

import tailwind from "twrnc";
import { useTheme } from "../../context/themeContext";
import { darkMapStyle, lightMapStyle } from "./mapStyles";
import i18n from "../../i18n/I18n";
import { LatLng } from "react-native-maps";

interface IMapChooseLocationProps {
  modalVisible: boolean;
  setSelectedCoordinate: (value: LatLng) => void;
  setModalVisible: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function MapChooseLocation({
  modalVisible,
  setModalVisible,
  setSelectedCoordinate,
}: IMapChooseLocationProps) {
  const { theme } = useTheme();
  const mapStyle = theme.dark ? darkMapStyle : lightMapStyle;
  const navigation = useNavigation();
  const INITIAL_CENTER = {
    lat: INITIAL_REGION.latitude,
    lng: INITIAL_REGION.longitude,
  };
  const [markerPosition, setMarkerPosition] = useState<google.maps.LatLng>();
  const handleMapPress = (event: google.maps.MapMouseEvent) => {
    setMarkerPosition(event.latLng!);
  };
  function handleSubmit() {
    setSelectedCoordinate({
      latitude: markerPosition!.lat(),
      longitude: markerPosition!.lng(),
    });
    setModalVisible(false);
  }

  return (
    <Modal animationType="fade" transparent={true} visible={modalVisible}>
      <View
        style={tailwind`flex-1  justify-center items-center bg-opacity-50 bg-gray-900`}
      >
        <GoogleMap
          mapContainerStyle={{ width: "100%", height: "100%" }}
          options={{
            styles: mapStyle,
            mapTypeId: "roadmap",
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
          center={INITIAL_CENTER}
          onClick={handleMapPress}
        >
          {markerPosition ? (
            <OverlayView
              key={0}
              position={{
                lat: markerPosition!.lat(),
                lng: markerPosition!.lng(),
              }}
              mapPaneName={OverlayView.MAP_PANE}
              getPixelPositionOffset={(width, height) => ({
                x: -(width / 2),
                y: -height / 2, // Adjust the Y offset if needed
              })}
            >
              <View
                style={tailwind`flex-col justify-center items-center aspect-1 h-8`}
              >
                <Image
                  source={require("../../../assets/placeholder.png")}
                  style={tailwind`w-8 h-8`}
                />
              </View>
            </OverlayView>
          ) : (
            <></>
          )}
        </GoogleMap>
      </View>
      {markerPosition == null ? (
        <View
          style={tailwind`absolute flex-row items-center justify-center left-1/12  top-2 w-10/12 h-1/12 rounded-full bg-[${theme.background}]`}
        >
          <Text style={tailwind`font-bold text-lg text-[${theme.text}]`}>
            {i18n.t("please pick a location on the map")}
          </Text>
        </View>
      ) : (
        ""
      )}

      <View
        style={tailwind`absolute flex-row items-center justify-center rounded-full bottom-2 w-full h-1/12 bg-[${theme.background}]`}
      >
        <TouchableOpacity
          activeOpacity={0.6}
          style={tailwind` flex items-center  justify-center  bg-[#4CBB17] w-5/12 h-7/12 mx-1 rounded-lg`}
          onPress={() => {
            setModalVisible(false);
          }}
        >
          <Text style={tailwind`text-white font-semibold`}>
            {i18n.t("cancel")}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          disabled={markerPosition == null}
          activeOpacity={0.6}
          style={tailwind`  flex  items-center  justify-center bg-[#4CBB17] w-5/12 h-7/12 mx-1 rounded-lg`}
          onPress={() => {
            handleSubmit();
          }}
        >
          <Text style={tailwind`text-white font-semibold`}>
            {i18n.t("select")}
          </Text>
        </TouchableOpacity>
      </View>
    </Modal>
  );
}

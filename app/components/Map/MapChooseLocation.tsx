import {
  Image,
  Text,
  TouchableOpacity,
  View,
  StyleSheet,
  Modal,
} from "react-native";
import React, { useEffect, useState, Component, useRef } from "react";
import MapView, {
  LatLng,
  MapPressEvent,
  Marker,
  MarkerPressEvent,
  PROVIDER_GOOGLE,
  PanDragEvent,
} from "react-native-maps";
import * as Location from "expo-location";
import { useNavigation } from "expo-router";
import { INITIAL_REGION } from "../constants";

import tailwind from "twrnc";
import { useTheme } from "../../context/themeContext";
import { darkMapStyle, lightMapStyle } from "./mapStyles";
import i18n from "../../i18n/I18n";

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
  const navigation = useNavigation();
  const [markerPosition, setMarkerPosition] = useState<LatLng>();
  const handleMapPress = (event: { nativeEvent: { coordinate: any } }) => {
    const { coordinate } = event.nativeEvent;
    setMarkerPosition(coordinate);
  };
  function handleSubmit() {
    setSelectedCoordinate(markerPosition!);
    setModalVisible(false);
  }

  return (
    <Modal animationType="fade" transparent={true} visible={modalVisible}>
      <View
        style={tailwind`flex-1  justify-center items-center bg-opacity-50 bg-gray-900`}
      >
        <MapView
          customMapStyle={theme.dark ? darkMapStyle : lightMapStyle}
          onPress={handleMapPress}
          style={tailwind`w-full h-full `}
          provider={PROVIDER_GOOGLE}
          initialRegion={INITIAL_REGION}
          showsUserLocation={true}
          showsMyLocationButton={false}
          mapPadding={{ top: 0, right: 0, bottom: 0, left: 0 }}
        >
          {markerPosition && <Marker coordinate={markerPosition} />}
        </MapView>
      </View>
      {markerPosition == null ? (
        <View
          style={tailwind`absolute flex-row items-center justify-center left-1/12  top-2 w-10/12 h-1/12 rounded-full bg-[${theme.background}]`}
        >
          <Text style={tailwind`text-[${theme.text}] font-bold text-lg`}>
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

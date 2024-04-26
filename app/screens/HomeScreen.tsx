import {
  View,
  Text,
  StyleSheet,
  Animated,
  TouchableOpacity,
} from "react-native";
import React, { useRef, useState } from "react";
import Map from "../../components/Map/MainMap";
import { markers } from "../../components/constants";
import RadioButton from "../../components/Input/RadioButton";
import tailwind from "twrnc";
import PropertyDetails from "../../components/Display/PropertyDetails";
import { MarkerData, PropertyType } from "../../types/Types";
import {
  MapPressEvent,
  MarkerPressEvent,
  PanDragEvent,
} from "react-native-maps";
import { Icon } from "@rneui/base";
import FontAwesome from "react-native-vector-icons/FontAwesome";
import FiltersTab from "../../components/Display/FilterTab";

export default function HomeScreen({ navigation }: any) {
  const animation = useRef(new Animated.Value(-200)).current;
  const translateY = useRef(new Animated.Value(800)).current;
  const [filtersIsOpen, setfiltersIsOpen] = useState(false);

  const [isVisible, setIsVisible] = useState(false);

  const onMarkerPress = (event: MarkerPressEvent, marker: MarkerData) => {
    event.preventDefault(); // Stop the event from propagating to the map
    event.stopPropagation();
    //mapRef.current?.animateToRegion(marker);
    openPropertyDetails();
    // alert(marker.latitude);
  };

  const onMapPress = (event: PanDragEvent) => {
    closePropertyDetails();
  };
  const openPropertyDetails = () => {
    Animated.timing(animation, {
      toValue: 5,
      duration: 500,
      useNativeDriver: false,
    }).start();
    setIsVisible(true);
  };

  const closePropertyDetails = () => {
    Animated.timing(animation, {
      toValue: -200,
      duration: 300,
      useNativeDriver: false,
    }).start();
    setIsVisible(false);
  };

  const openTab = () => {
    setfiltersIsOpen(true);
    Animated.timing(translateY, {
      toValue: 0,
      duration: 300,
      useNativeDriver: false,
    }).start();
  };

  const closeTab = () => {
    setfiltersIsOpen(false);
    Animated.timing(translateY, {
      toValue: 800,
      duration: 300,
      useNativeDriver: false,
    }).start();
  };

  //Make the API call for fetching all markers data and rendring them
  return (
    <View style={tailwind`flex-1 `}>
      <Map
        onMapPress={onMapPress}
        markers={markers}
        onMarkerPress={onMarkerPress}
      />
      <View style={tailwind`absolute w-full top-15`}>
        <RadioButton
          options={[
            { label: "Apartments", value: "option1" },
            { label: "Buildings", value: "option2" },
            { label: "Chalets", value: "option3" },
            { label: "Villas", value: "option4" },
            { label: "Shops", value: "option5" },
            { label: "Workspaces", value: "Workspace" },
          ]}
          color={"#3062C8"}
        />
      </View>
      <Animated.View
        style={[
          tailwind`flex flex-col justify-center items-center absolute bottom-20 w-full h-32`,
          { bottom: animation },
        ]}
      >
        <PropertyDetails navigationObj={navigation} />
      </Animated.View>
      <TouchableOpacity
        onPress={() => {
          if (!filtersIsOpen) openTab();
          else {
            closeTab();
          }
        }}
        activeOpacity={0.9}
        style={tailwind`absolute flex items-center justify-center left-10.1/12 top-2 bg-white rounded-lg w-12 h-12`}
      >
        <FontAwesome name="sliders" size={30} color={"#4882FE"} />
      </TouchableOpacity>
      <FiltersTab
        isOpen={filtersIsOpen}
        setIsOpen={setfiltersIsOpen}
        translateY={translateY}
      />
    </View>
  );
}

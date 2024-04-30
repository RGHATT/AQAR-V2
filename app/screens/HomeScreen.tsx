import { View, Animated, TouchableOpacity } from "react-native";
import React, { useEffect, useRef, useState } from "react";
import RadioButton from "../components/Input/RadioButton";
import tailwind from "twrnc";
import PropertyDetails from "../components/Display/PropertyDetails";
import { MarkerPressEvent, PanDragEvent } from "react-native-maps";
import FontAwesome from "react-native-vector-icons/FontAwesome";
import FiltersTab from "../components/Display/FilterTab";
import { useDispatch, useSelector } from "react-redux";
import { getAllApprovedPropertyData } from "../context/actions/propertiesActions";
import { FiltersData, MarkerData, PropertyData } from "../context/types";
import MainMap from "../components/Map/MainMap";
import { propertyCategories } from "../components/constants";

export default function HomeScreen({ navigation }: any) {
  const animation = useRef(new Animated.Value(-200)).current;
  const translateY = useRef(new Animated.Value(800)).current;
  const [filtersIsOpen, setfiltersIsOpen] = useState(false);
  const dispatch = useDispatch<any>();
  const propertiesData = useSelector(
    (state: any) => state.data.properties
  ) as PropertyData[];

  const [filters, setFilters] = useState<FiltersData>({
    ownerID: "",
    category: "",
    governorate: "",
    municipality: "",
    district: "",
    priceLow: 20000,
    priceHigh: 500000,
    areaLow: 10,
    areaHigh: 2500,
    piecesLow: 1,
    piecesHigh: 50,
    garage: false,
    isNew: false,
  });

  const [filteredData, setFilteredData] = useState<PropertyData[]>();
  const [isVisible, setIsVisible] = useState(false);

  const [selectedProperty, setSelectedProperty] = useState<PropertyData>({
    id: "",
    images: [],
    category: "",
    coordinates: { latitude: 0, longitude: 0 }, // Or a default LatLng object
    governorate: "",
    municipality: "",
    district: "",
    address: "",
    title: "",
    price: 0,
    area: 0,
    pieces: 0,
    floors: 0,
    garage: false,
    isNew: false,
    approved: false,
    ownerID: "",
  });
  const [markersData, setMarkersData] = useState<MarkerData[]>();

  useEffect(() => {
    // Dispatch the action only if data has not been loaded yet
    dispatch(
      getAllApprovedPropertyData((error) => {
        // Optional error callback
        console.error(error);
      })
    );
  }, [dispatch]); // Include dataLoaded in the dependency array

  useEffect(() => {
    if (propertiesData == null) return;
    // Assuming properties is your array of PropertyData
    const filteredProperties = propertiesData.filter((property) => {
      // Check if each property satisfies the filter conditions
      return (
        // Check category
        (filters.category === "" || property.category === filters.category) &&
        // Check governorate
        (filters.governorate === "" ||
          property.governorate === filters.governorate) &&
        // Check municipality
        (filters.municipality === "" ||
          property.municipality === filters.municipality) &&
        // Check district
        (filters.district === "" || property.district === filters.district) &&
        // Check price range
        property.price >= filters.priceLow &&
        property.price <= filters.priceHigh &&
        // Check area range
        property.area >= filters.areaLow &&
        property.area <= filters.areaHigh &&
        // Check pieces range
        property.pieces >= filters.piecesLow &&
        property.pieces <= filters.piecesHigh &&
        // Check garage
        (!filters.garage || property.garage) &&
        // Check isNew
        (!filters.isNew || property.isNew)
      );
    });

    const markers: MarkerData[] = filteredProperties.map((propertyData) => ({
      latitude: propertyData.coordinates.latitude,
      longitude: propertyData.coordinates.longitude,
      latitudeDelta: 5,
      longitudeDelta: 5,
      propertyData: propertyData,
    }));
    setMarkersData(markers);
  }, [propertiesData, filters]); // Include dataLoaded in the dependency array

  const onMarkerPress = (event: MarkerPressEvent, marker: MarkerData) => {
    event.preventDefault(); // Stop the event from propagating to the map
    event.stopPropagation();
    setSelectedProperty(marker.propertyData);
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

  function applyFilters(data: FiltersData) {
    setFilters(data);
  }

  //Make the API call for fetching all markers data and rendring them
  return (
    <View style={tailwind`flex-1 `}>
      <MainMap
        onMapPress={onMapPress}
        markers={markersData ? markersData : []}
        onMarkerPress={onMarkerPress}
      />
      <View style={tailwind`absolute w-full top-15`}>
        <RadioButton
          setSelected={(value) => {
            const { category, ...restData } = filters;
            setFilters({ category: value, ...restData });
          }}
          selectedOption={filters.category}
          options={propertyCategories}
          color={"#3062C8"}
        />
      </View>
      <Animated.View
        style={[
          tailwind`flex flex-col justify-center items-center absolute bottom-20 w-full h-32`,
          { bottom: animation },
        ]}
      >
        <PropertyDetails
          propertyData={selectedProperty}
          navigationObj={navigation}
        />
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
        filtersData={filters}
        setFiltersData={(data: FiltersData) => applyFilters(data)}
        isOpen={filtersIsOpen}
        setIsOpen={setfiltersIsOpen}
        translateY={translateY}
      />
    </View>
  );
}

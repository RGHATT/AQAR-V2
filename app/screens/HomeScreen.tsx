import {
  View,
  Text,
  Animated,
  TouchableOpacity,
  Modal,
  ScrollView,
} from "react-native";
import React, { useEffect, useRef, useState } from "react";
import RadioButton from "../components/Input/RadioButton";
import tailwind from "twrnc";
import PropertyDetails from "../components/Display/PropertyDetails";
import MapView, { MarkerPressEvent, PanDragEvent } from "react-native-maps";
import FiltersTab from "../components/Display/FilterTab";
import { useDispatch, useSelector } from "react-redux";
import { getAllApprovedPropertyData } from "../context/actions/propertiesActions";
import { FiltersData, MarkerData, PropertyData, User } from "../context/types";
import { propertyCategories } from "../components/constants";
import * as Location from "expo-location";
import { useTheme } from "../context/themeContext";
import i18n from "../i18n/I18n";
import { BackHandler } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import MainMap from "../components/Map/MainMap";
import { FaSlidersH, FaLocationArrow } from "react-icons/fa";
import { IoMenu, IoLayers, IoArrowBackOutline } from "react-icons/io5";

export default function HomeScreen({ navigation }: any) {
  const animation = useRef(new Animated.Value(-200)).current;
  const translateY = useRef(new Animated.Value(800)).current;
  const [filtersIsOpen, setfiltersIsOpen] = useState(false);
  const [isSatalite, setIsSatalite] = useState(false);
  const [layoutVisible, setLayoutVisible] = useState(false);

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
    priceLow: 0,
    priceHigh: 50000000,
    areaLow: 0,
    areaHigh: 25000,
    piecesLow: 0,
    piecesHigh: 150,
    garage: false,
    furnished: false,
  });

  const [filteredData, setFilteredData] = useState<PropertyData[]>([]);
  const [showSingleProperty, setShowSingleProperty] =
    useState<PropertyData | null>(null);
  const allData = useSelector((state: any) => state.admin).data;
  const userData = useSelector((state: any) => state.auth).user as User;

  const [selectedProperty, setSelectedProperty] = useState<PropertyData>({
    id: "",
    images: [],
    category: "",
    coordinates: { latitude: 0, longitude: 0 }, // Or a default LatLng object
    governorate: "",
    municipality: "",
    district: "",
    title: "",
    price: 0,
    area: 0,
    pieces: 0,
    floors: 0,
    garage: false,
    furnished: false,
    approved: false,
    pending: false,
    ownerID: "",
  });
  const [markersData, setMarkersData] = useState<MarkerData[]>();
  const { theme, toggleThemeSave } = useTheme();
  React.useEffect(() => {
    const unsubscribe = navigation.addListener("focus", () => {
      // The screen is focused
      setLayoutVisible(false);
      console.log("layout reset");
      // Call any action
    });

    // Return the function to unsubscribe from the event so it gets removed on unmount
    return unsubscribe;
  }, [navigation]);

  useFocusEffect(
    React.useCallback(() => {
      const onBackPress = () => {
        if (filtersIsOpen) {
          closeTab();
          return true; // Prevent default back behavior
        }
        if (layoutVisible) {
          setLayoutVisible(false);
          return true;
        }
        return false; // Allow default back behavior
      };

      BackHandler.addEventListener("hardwareBackPress", onBackPress);
      return () =>
        BackHandler.removeEventListener("hardwareBackPress", onBackPress);
    }, [filtersIsOpen])
  );

  useEffect(() => {
    if (userData == null) return;
    if (userData.darkMode && !theme.dark) {
      toggleThemeSave();
    }
    if (userData.language !== i18n.locale) {
      i18n.locale = userData.language;
    }
  }, [userData]);

  useEffect(() => {
    // Dispatch the action only if data has not been loaded yet
    dispatch(
      getAllApprovedPropertyData((error) => {
        // Optional error callback
        console.error(error);
      })
    );
  }, [dispatch, allData]); // Include dataLoaded in the dependency array

  const filteredProperties = React.useMemo(() => {
    if (!propertiesData) return [];
    return propertiesData.filter((property) => {
      return (
        (filters.category === "" || property.category === filters.category) &&
        (filters.governorate === "" ||
          property.governorate === filters.governorate) &&
        (filters.municipality === "" ||
          property.municipality === filters.municipality) &&
        (filters.district === "" || property.district === filters.district) &&
        property.price >= filters.priceLow &&
        property.price <= filters.priceHigh &&
        property.area >= filters.areaLow &&
        property.area <= filters.areaHigh &&
        property.pieces >= filters.piecesLow &&
        property.pieces <= filters.piecesHigh &&
        (!filters.garage || property.garage) &&
        (!filters.furnished || property.furnished)
      );
    });
  }, [propertiesData, filters]);

  useEffect(() => {
    if (propertiesData == null) return;
    setFilteredData(filteredProperties);
    const markers: MarkerData[] = filteredProperties.map((propertyData) => ({
      latitude: propertyData.coordinates.latitude,
      longitude: propertyData.coordinates.longitude,
      latitudeDelta: 5,
      longitudeDelta: 5,
      propertyData: propertyData,
    }));
    setMarkersData(markers);
  }, [propertiesData, filters, allData]); // Include dataLoaded in the dependency array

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
    if (filtersIsOpen) closeTab();
    Animated.timing(animation, {
      toValue: 5,
      duration: 500,
      useNativeDriver: false,
    }).start();
    setShowSingleProperty(selectedProperty);
    setLayoutVisible(true);
  };

  const closePropertyDetails = () => {
    Animated.timing(animation, {
      toValue: -200,
      duration: 300,
      useNativeDriver: false,
    }).start();
    setShowSingleProperty(null);
    setLayoutVisible(false);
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
  const mapRef = useRef<MapView | null>(null);

  const animateToCurrentLocation = async () => {
    // Request location permission if needed
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== "granted") {
      console.warn("Location permission not granted");
      return;
    }

    // Get current location
    const location = await Location.getCurrentPositionAsync({});

    // Animate the map to the user's location with a smooth transition
    mapRef.current?.animateToRegion(
      {
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
        latitudeDelta: 0.01, // Adjust for desired zoom level
        longitudeDelta: 0.01, // Adjust for desired zoom level
      },
      1000
    ); // Adjust animation duration in milliseconds (optional)
  };

  //Make the API call for fetching all markers data and rendring them
  return (
    <View style={tailwind`flex-1 `}>
      <MainMap
        setMap={mapRef}
        isSatellite={isSatalite}
        markers={markersData ? markersData : []}
        onMarkerPress={onMarkerPress}
        onMapPress={() => onMapPress}
      />
      {/* <View style={tailwind`absolute w-full top-15`}>
        <RadioButton
          setSelected={(value) => {
            const { category, ...restData } = filters;
            setFilters({ category: value, ...restData });
          }}
          selectedOption={filters.category}
          options={propertyCategories}
          color={"#4CBB17"}
        />
      </View> */}
      {/* <Animated.View
        style={[
          tailwind`flex flex-col justify-center items-center absolute bottom-20 w-full h-32`,
          { bottom: animation },
        ]}
      >
        <PropertyDetails
          propertyData={selectedProperty}
          navigationObj={navigation}
        />
      </Animated.View> */}
      {/* here need to add a search field in which we have filter button and on click of search field we will open tab and if tab already open then will close it  */}
      {/* Search field with filter button */}
      <View
        style={tailwind`absolute top-2 mx-1 flex-row items-center bg-white rounded-full border border-gray-300 p-1.5 w-[95%]`}
      >
        <TouchableOpacity
          onPress={() => {
            if (!filtersIsOpen) openTab();
            else closeTab();
          }}
          activeOpacity={0.9}
          style={tailwind`flex-1 flex-row items-center justify-between px-3 py-2`}
        >
          {/* Text content mimicking the Flutter design */}
          <View style={tailwind`flex-1`}>
            <Text
              style={tailwind`text-base font-medium text-black`}
              numberOfLines={1}
              ellipsizeMode="tail"
            >
              {i18n.t("search")}
            </Text>
          </View>
          {/* Filter Ionicons button */}
          <View
            style={tailwind`w-8 h-8 bg-white rounded-full items-center justify-center shadow-md`}
          >
            <FaSlidersH name="sliders" size={20} color={"#4CBB17"} />
          </View>
        </TouchableOpacity>
      </View>
      {/* <TouchableOpacity
        onPress={() => {
          if (!filtersIsOpen) openTab();
          else {
            closeTab(); 
          }
        }}
        activeOpacity={0.9}
        style={tailwind`absolute flex items-center justify-center left-10.3/12 top-2.3 bg-[${theme.background}] rounded-lg w-10 h-10`}
      >
        <FontAwesome name="sliders" size={25} color={"#4CBB17"} />
      </TouchableOpacity> */}
      <TouchableOpacity
        onPress={() => {
          setLayoutVisible(true);
        }}
        activeOpacity={0.9}
        style={tailwind`absolute flex items-center justify-center left-10.3/12 bottom-64 bg-[${theme.background}]  rounded-lg w-10 h-10`}
      >
        <IoMenu type="ionicon" name="menu" size={25} color={"#4CBB17"} />
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => {
          setIsSatalite(!isSatalite);
        }}
        activeOpacity={0.9}
        style={tailwind`absolute flex items-center justify-center left-10.3/12 bottom-50 bg-[${theme.background}]  rounded-lg w-10 h-10`}
      >
        <IoLayers name="layers" type="ionicon" size={25} color={"#4CBB17"} />
      </TouchableOpacity>
      <TouchableOpacity
        onPress={async () => {
          await animateToCurrentLocation();
        }}
        activeOpacity={0.9}
        style={tailwind`absolute flex items-center justify-center left-10.3/12 bottom-36 bg-[${theme.background}]  rounded-lg w-10 h-10`}
      >
        <FaLocationArrow name="location-arrow" size={25} color={"#4CBB17"} />
      </TouchableOpacity>

      {/* Single Property View with Animated.View */}
      {showSingleProperty && (
        <Animated.View
          style={[
            tailwind`flex flex-col justify-center items-center absolute bottom-0 w-full`,
            { transform: [{ translateY: animation }] },
          ]}
        >
          <PropertyDetails
            propertyData={showSingleProperty}
            navigationObj={navigation}
          />
          {/* Back button for single property */}
          <TouchableOpacity
            onPress={() => {
              closePropertyDetails();
            }}
            style={tailwind`absolute top-4 left-4 bg-[${theme.background}] rounded-full p-2`}
          >
            <IoArrowBackOutline
              size={30}
              name="arrow-back-outline"
              type="ionicon"
              color="#4CBB17"
            />
          </TouchableOpacity>
        </Animated.View>
      )}

      {/* Modal for Property List */}
      <Modal
        style={tailwind`flex-col w-full h-full bg-[${theme.background}]`}
        visible={layoutVisible && !showSingleProperty}
        animationType="slide"
      >
        <View style={tailwind`flex-1 bg-[${theme.background}]`}>
          {/* Header for property list */}
          <View style={tailwind`h-1/12 bg-[${theme.background}]`}>
            <View style={tailwind`ml-6 mt-4 flex-row items-center`}>
              <TouchableOpacity
                onPress={() => {
                  setShowSingleProperty(null);
                  setLayoutVisible(false);
                }}
              >
                <IoArrowBackOutline
                  size={30}
                  name="arrow-back-outline"
                  type="ionicon"
                  color="#4CBB17"
                />
              </TouchableOpacity>
              <Text
                style={tailwind`text-[${theme.text}] ml-5 font-bold text-xl`}
              >
                {i18n.t("property list")}
              </Text>
            </View>
            <TouchableOpacity
              onPress={() => {
                if (!filtersIsOpen) openTab();
                else closeTab();
              }}
              activeOpacity={0.9}
              style={tailwind`absolute flex items-center justify-center left-10.3/12 top-2.7 bg-[${theme.primary}] rounded-lg w-10 h-10`}
            >
              <FaSlidersH name="sliders" size={25} color={theme.iconPrimary} />
            </TouchableOpacity>
          </View>
          {/* Property list */}
          <View style={tailwind`flex-1 bg-[${theme.background}]`}>
            <ScrollView>
              {filteredData?.map((data, index) => (
                <View key={index} style={tailwind`my-4`}>
                  <PropertyDetails
                    propertyData={data}
                    navigationObj={navigation}
                  />
                </View>
              ))}
            </ScrollView>
          </View>
        </View>
        <FiltersTab
          filtersData={filters}
          setFiltersData={(data: FiltersData) => applyFilters(data)}
          isOpen={filtersIsOpen}
          setIsOpen={setfiltersIsOpen}
          onClose={() => closeTab()}
          translateY={translateY}
        />
      </Modal>

      <FiltersTab
        filtersData={filters}
        setFiltersData={(data: FiltersData) => applyFilters(data)}
        isOpen={filtersIsOpen}
        setIsOpen={setfiltersIsOpen}
        onClose={() => closeTab()}
        translateY={translateY}
      />

      <FiltersTab
        filtersData={filters}
        setFiltersData={(data: FiltersData) => applyFilters(data)}
        isOpen={filtersIsOpen}
        setIsOpen={setfiltersIsOpen}
        onClose={() => closeTab()}
        translateY={translateY}
      />
    </View>
  );
}

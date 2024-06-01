import {
  View,
  Text,
  Animated,
  TouchableOpacity,
  Modal,
  ScrollView,
  GestureResponderEvent,
} from "react-native";
import React, { useEffect, useRef, useState } from "react";
import RadioButton from "../components/Input/RadioButton";
import tailwind from "twrnc";
import PropertyDetails from "../components/Display/PropertyDetails";
import FontAwesome from "react-native-vector-icons/FontAwesome";
import FiltersTab from "../components/Display/FilterTab";
import { useDispatch, useSelector } from "react-redux";
import { getAllApprovedPropertyData } from "../context/actions/propertiesActions";
import { FiltersData, MarkerData, PropertyData, User } from "../context/types";
import MainMap from "../components/Map/MainMap";
import { propertyCategories } from "../components/constants";
import { Icon } from "@rneui/base";
import * as Location from "expo-location";
import { useTheme } from "../context/themeContext";
import i18n from "../i18n/I18n";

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
    priceLow: 20000,
    priceHigh: 500000,
    areaLow: 10,
    areaHigh: 2500,
    piecesLow: 1,
    piecesHigh: 50,
    garage: false,
    furnished: false,
  });

  const [filteredData, setFilteredData] = useState<PropertyData[]>([]);
  const [isVisible, setIsVisible] = useState(true);
  const allData = useSelector((state: any) => state.admin).data;
  const userData = useSelector((state: any) => state.auth).user as User;

  const [selectedProperty, setSelectedProperty] = useState<PropertyData>();
  const [markersData, setMarkersData] = useState<MarkerData[]>();
  const { theme, toggleThemeSave } = useTheme();

  useEffect(() => {
    if (selectedProperty)
      map!.panTo({
        lat: selectedProperty!.coordinates.latitude,
        lng: selectedProperty!.coordinates.longitude,
      });
  }, [selectedProperty]);

  useEffect(() => {
    const unsubscribe = navigation.addListener("focus", () => {
      // The screen is focused
      setLayoutVisible(false);
      console.log("layout reset");
      // Call any action
    });

    // Return the function to unsubscribe from the event so it gets removed on unmount
    return unsubscribe;
  }, [navigation]);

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
        (!filters.furnished || property.furnished)
      );
    });
    setFilteredData(filteredProperties);
    const markers: MarkerData[] = filteredProperties.map((propertyData) => ({
      latitude: propertyData.coordinates.latitude,
      longitude: propertyData.coordinates.longitude,
      propertyData: propertyData,
    }));
    setMarkersData(markers);
  }, [propertiesData, filters, allData]); // Include dataLoaded in the dependency array

  const onMarkerPress = (event: GestureResponderEvent, marker: MarkerData) => {
    try {
      setSelectedProperty(marker.propertyData);
      openPropertyDetails();
    } catch (error) {
      console.error(error);
    }
  };

  const onMapPress = () => {
    closePropertyDetails();
  };
  const openPropertyDetails = () => {
    Animated.timing(animation, {
      toValue: 5,
      duration: 500,
      useNativeDriver: false,
    }).start();
    //setIsVisible(true);
  };

  const closePropertyDetails = () => {
    Animated.timing(animation, {
      toValue: -200,
      duration: 300,
      useNativeDriver: false,
    }).start();
    // setIsVisible(false);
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
  const [map, setMap] = useState<google.maps.Map>();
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
    map!.panTo({
      lat: location.coords.latitude,
      lng: location.coords.longitude,
    }); // Adjust animation duration in milliseconds (optional)
  };

  return (
    <View style={tailwind`flex-1`}>
      <MainMap
        setMap={setMap}
        isSatellite={isSatalite}
        onMapPress={onMapPress}
        markers={markersData ? markersData : []}
        onMarkerPress={onMarkerPress}
      />
      <View style={tailwind`absolute w-full top-15`}>
        <View style={tailwind` flex-row justify-center items-center w-full `}>
          <ScrollView
            horizontal
            contentContainerStyle={tailwind` flex-row justify-center items-center`}
            showsHorizontalScrollIndicator={false}
            style={tailwind`w-full`}
          >
            <RadioButton
              setSelected={(value) => {
                const { category, ...restData } = filters;
                setFilters({ category: value, ...restData });
              }}
              selectedOption={filters.category}
              options={propertyCategories}
              color={"#4CBB17"}
            />
          </ScrollView>
        </View>
      </View>
      <Animated.View
        style={[
          tailwind`absolute bottom-20 w-full h-32`,
          { bottom: animation },
        ]}
      >
        {selectedProperty ? (
          <PropertyDetails
            propertyData={selectedProperty}
            navigationObj={navigation}
          />
        ) : null}
      </Animated.View>
      <TouchableOpacity
        onPress={() => (filtersIsOpen ? closeTab() : openTab())}
        activeOpacity={0.9}
        style={tailwind`absolute left-10.3/12 top-2.3 bg-[${theme.background}] rounded-lg w-10 h-10 flex items-center justify-center`}
      >
        <FontAwesome name="sliders" size={25} color={"#4CBB17"} />
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => setLayoutVisible(true)}
        activeOpacity={0.9}
        style={tailwind`absolute left-10.3/12 bottom-64 bg-[${theme.background}] rounded-lg w-10 h-10 flex items-center justify-center`}
      >
        <Icon type="ionicon" name="menu" size={25} color={"#4CBB17"} />
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => setIsSatalite(!isSatalite)}
        activeOpacity={0.9}
        style={tailwind`absolute left-10.3/12 bottom-50 bg-[${theme.background}] rounded-lg w-10 h-10 flex items-center justify-center`}
      >
        <Icon name="layers" type="ionicon" size={25} color={"#4CBB17"} />
      </TouchableOpacity>
      <TouchableOpacity
        onPress={animateToCurrentLocation}
        activeOpacity={0.9}
        style={tailwind`absolute left-10.3/12 bottom-36 bg-[${theme.background}] rounded-lg w-10 h-10 flex items-center justify-center`}
      >
        <FontAwesome name="location-arrow" size={25} color={"#4CBB17"} />
      </TouchableOpacity>
      <Modal
        style={tailwind`w-full h-full bg-[${theme.background}]`}
        visible={layoutVisible}
      >
        <View style={tailwind`h-1/12 bg-[${theme.background}]`}>
          <View style={tailwind`ml-6 mt-4 flex-row items-center`}>
            <TouchableOpacity
              onPress={() => setLayoutVisible(false)}
              style={tailwind``}
            >
              <Icon
                size={30}
                name="arrow-back-outline"
                type="ionicon"
                color="#4CBB17"
              />
            </TouchableOpacity>
            <Text style={tailwind`text-[${theme.text}] ml-5 font-bold text-xl`}>
              {i18n.t("property list")}
            </Text>
          </View>
          <TouchableOpacity
            onPress={() => (filtersIsOpen ? closeTab() : openTab())}
            activeOpacity={0.9}
            style={tailwind`absolute left-10.3/12 top-2.7 bg-[${theme.primary}] rounded-lg w-10 h-10 flex items-center justify-center`}
          >
            <FontAwesome name="sliders" size={25} color={theme.iconPrimary} />
          </TouchableOpacity>
        </View>
        <View style={tailwind`h-11/12 bg-[${theme.background}]`}>
          <ScrollView>
            {filteredData.map((data, index) => (
              <View key={index} style={tailwind`flex-1 my-4`}>
                <PropertyDetails
                  setIsVisible={setLayoutVisible}
                  propertyData={data}
                  navigationObj={navigation}
                />
              </View>
            ))}
          </ScrollView>
        </View>
        <FiltersTab
          filtersData={filters}
          setFiltersData={applyFilters}
          isOpen={filtersIsOpen}
          setIsOpen={setfiltersIsOpen}
          translateY={translateY}
        />
      </Modal>

      <FiltersTab
        filtersData={filters}
        setFiltersData={applyFilters}
        isOpen={filtersIsOpen}
        setIsOpen={setfiltersIsOpen}
        translateY={translateY}
      />
    </View>
  );
}

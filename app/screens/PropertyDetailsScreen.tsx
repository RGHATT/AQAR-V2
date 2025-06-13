import {
  View,
  Text,
  ScrollView,
  Dimensions,
  TouchableOpacity,
  Modal,
  Image,
} from "react-native";
import Carousel from "react-native-reanimated-carousel";
import { GoogleMap, OverlayView, useJsApiLoader } from "@react-google-maps/api";
import React, { useEffect, useState, useRef } from "react";
import tailwind from "twrnc";
import { IoArrowBackOutline } from "react-icons/io5";
import { IoChevronBack, IoChevronForward } from "react-icons/io5";
import { IoMdHeartEmpty, IoMdHeart } from "react-icons/io";
import DetailsIcon from "../components/Display/DetailsIcon";
import PosterProfile from "../components/Profile/PosterProfile";
import PropertyFacility from "../components/Display/PropertyFacility";
import { PropertyData, User } from "../context/types";
import {
  addPropertyToUserFavorites,
  getUserProfile,
  removePropertyFromUserFavorites,
} from "../context/actions/userProfileActions";
import { useDispatch, useSelector } from "react-redux";
import { useTheme } from "../context/themeContext";
import { darkMapStyle, lightMapStyle } from "../components/Map/mapStyles";
import i18n from "../i18n/I18n";
import { INITIAL_REGION } from "../components/constants";
import { Icon } from "@rneui/base";

export default function PropertyDetailsScreen({ route, navigation }: any) {
  const [imageViewVisible, setImageViewVisible] = useState(false);
  const PAGE_WIDTH = Dimensions.get("window").width;
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const mainCarouselRef = useRef(null); // Ref for main carousel
  const modalCarouselRef = useRef(null); // Ref for modal carousel

  const { propertyData }: { propertyData: PropertyData } = route.params;
  const [ownerProfile, setOwnerProfile] = useState<User>();
  const dispatch = useDispatch<any>();
  const [isFavorited, setIsFavorited] = useState(false);
  const userData = useSelector((state: any) => state.auth).user as User;
  const { theme } = useTheme();
  const mapStyle = theme.dark ? darkMapStyle : lightMapStyle;

  // Navigation functions for main and modal carousels
  const goToPrevious = (carouselRef: any) => {
    if (carouselRef.current) {
      const prevIndex =
        currentImageIndex === 0
          ? propertyData.images.length - 1
          : currentImageIndex - 1;
      carouselRef.current.prev(); // Use prev() for reanimated-carousel
      setCurrentImageIndex(prevIndex);
    }
  };

  const goToNext = (carouselRef: any) => {
    if (carouselRef.current) {
      const nextIndex =
        currentImageIndex === propertyData.images.length - 1
          ? 0
          : currentImageIndex + 1;
      carouselRef.current.next(); // Use next() for reanimated-carousel
      setCurrentImageIndex(nextIndex);
    }
  };

  useEffect(() => {
    const fetchOwnerData = async () => {
      const data = await getUserProfile(propertyData.ownerID);
      console.log("ownerData " + JSON.stringify(data));
      setOwnerProfile(data);
    };
    fetchOwnerData();
  }, []);

  const INITIAL_CENTER = {
    lat: INITIAL_REGION.latitude,
    lng: INITIAL_REGION.longitude,
  };

  useEffect(() => {
    setIsFavorited(userData.favorites.some((item) => item === propertyData.id));
  }, [userData, propertyData]);

  function handleFavoritesClick() {
    if (!isFavorited) {
      setIsFavorited(true);
      dispatch(
        addPropertyToUserFavorites(userData.id, propertyData.id, (error) => {
          console.error(error);
        })
      );
    } else {
      setIsFavorited(false);
      dispatch(
        removePropertyFromUserFavorites(
          userData.id,
          propertyData.id,
          (error) => {
            console.error(error);
          }
        )
      );
    }
  }

  // Common renderItem for both carousels
  const renderItem = ({ index }: { index: number }) => (
    <TouchableOpacity
      activeOpacity={1}
      onPress={() => setImageViewVisible(true)}
      key={index}
      style={{
        alignItems: "center",
        justifyContent: "center",
        flex: 1,
      }}
    >
      <Image
        style={tailwind`w-full h-full`}
        source={{ uri: `${propertyData.images[index]}` }}
      />
    </TouchableOpacity>
  );

  return (
    <ScrollView>
      <Modal
        style={tailwind`bg-[${theme.background}]`}
        visible={imageViewVisible}
      >
        <View style={tailwind`flex-col w-full h-full bg-[${theme.background}]`}>
          <View style={tailwind`flex-row my-4 w-full h-1/12`}>
            <TouchableOpacity
              onPress={() => {
                setImageViewVisible(false);
              }}
              style={tailwind`mx-4 mt-2`}
            >
              <IoArrowBackOutline
                size={40}
                name="arrow-back-outline"
                type="ionicon"
                color="#4CBB17"
              />
            </TouchableOpacity>
          </View>
          <View
            style={tailwind`relative flex items-center pt-15 h-full w-full`}
          >
            <Carousel
              ref={modalCarouselRef}
              loop
              defaultIndex={currentImageIndex}
              width={PAGE_WIDTH / 1.1}
              height={500}
              data={propertyData.images}
              onSnapToItem={(index) => setCurrentImageIndex(index)}
              renderItem={renderItem}
            />
            {/* Navigation Buttons for Modal Carousel */}
            <TouchableOpacity
              style={tailwind`absolute left-2 top-1/2 -translate-y-1/2 bg-black bg-opacity-50 rounded-full p-2`}
              onPress={() => goToPrevious(modalCarouselRef)}
              accessibilityLabel="Previous image"
            >
              <IoChevronBack name="chevron-back" size={24} color="white" />
            </TouchableOpacity>
            <TouchableOpacity
              style={tailwind`absolute right-2 top-1/2 -translate-y-1/2 bg-black bg-opacity-50 rounded-full p-2`}
              onPress={() => goToNext(modalCarouselRef)}
              accessibilityLabel="Next image"
            >
              <IoChevronForward
                name="chevron-forward"
                size={24}
                color="white"
              />
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <View style={tailwind`flex-col items-center bg-[${theme.background}]`}>
        <View style={tailwind`flex-row items-center w-full`}>
          <TouchableOpacity
            onPress={() => {
              navigation.goBack();
            }}
            style={tailwind`ml-3.5 mt-1`}
          >
            <IoArrowBackOutline
              size={30}
              name="arrow-back-outline"
              type="ionicon"
              color="#4CBB17"
            />
          </TouchableOpacity>
          <Text
            style={tailwind`text-[${theme.text}] font-bold text-xl ml-5 my-3`}
          >
            {i18n.t("property details")}
          </Text>
        </View>

        <View style={tailwind`relative w-full`}>
          <Carousel
            ref={mainCarouselRef}
            enabled={false}
            autoPlay={true}
            autoPlayInterval={3000}
            loop
            defaultIndex={currentImageIndex}
            width={PAGE_WIDTH}
            height={500}
            data={propertyData.images}
            onSnapToItem={(index) => setCurrentImageIndex(index)}
            renderItem={renderItem}
          />
          {/* Navigation Buttons for Main Carousel */}
          <TouchableOpacity
            style={tailwind`absolute left-2 top-1/2 -translate-y-1/2 bg-black bg-opacity-50 rounded-full p-2`}
            onPress={() => goToPrevious(mainCarouselRef)}
            accessibilityLabel="Previous image"
          >
            <IoChevronBack name="chevron-back" size={24} color="white" />
          </TouchableOpacity>
          <TouchableOpacity
            style={tailwind`absolute right-2 top-1/2 -translate-y-1/2 bg-black bg-opacity-50 rounded-full p-2`}
            onPress={() => goToNext(mainCarouselRef)}
            accessibilityLabel="Next image"
          >
            <IoChevronForward name="chevron-forward" size={24} color="white" />
          </TouchableOpacity>
        </View>

        <View style={tailwind`w-full`}>
          <Text
            style={tailwind`text-[${theme.text}] font-bold text-2xl ml-5 mt-2 mb-1`}
          >
            {propertyData.title}
          </Text>
        </View>
        <View style={tailwind`flex flex-row items-center w-full`}>
          <View
            style={tailwind`flex items-center justify-center w-30 h-10 rounded-lg bg-[${theme.primary}] ml-5`}
          >
            <Text
              style={tailwind`text-[${theme.text}] font-bold text-sm text-center text-[#4CBB17]`}
            >
              {i18n.t(propertyData.category)}
            </Text>
          </View>
          <View
            style={tailwind`flex items-center justify-center w-30 h-10 rounded-lg bg-[${theme.primary}] ml-2`}
          >
            <Text
              style={tailwind`text-[${theme.text}] font-bold text-base text-center text-[#4CBB17]`}
            >
              {propertyData.price}
            </Text>
          </View>
          <TouchableOpacity
            onPress={() => {
              handleFavoritesClick();
            }}
            activeOpacity={0.8}
            style={tailwind`flex justify-center ml-auto bg-[${theme.primary}] rounded-full w-12 h-12 mr-7`}
          >
            {isFavorited ? (
              <IoMdHeart size={35} color="#4CBB17" style={{ padding: 4 }} />
            ) : (
              <IoMdHeartEmpty
                size={35}
                color="#5CBB17"
                style={{ padding: 4 }}
              />
            )}
          </TouchableOpacity>
        </View>
        <View style={tailwind`flex flex-row w-full items-center my-2`}>
          <DetailsIcon
            amount={propertyData.pieces.toString()}
            iconName="door-front"
            iconType="MaterialIcons"
            label={i18n.t("pieces")}
          />
          <DetailsIcon
            amount={propertyData.floors.toString()}
            iconName="stairs"
            iconType="MaterialIcons"
            label={i18n.t("floors")}
          />
          <DetailsIcon
            amount={propertyData.area.toString() + " m"}
            iconName="resize-full-screen"
            iconType="entypo"
            label={i18n.t("area")}
          />
        </View>
        <View style={tailwind`w-10.6/12 my-1 h-0.5 bg-slate-100`}></View>

        <View style={tailwind`flex flex-col my-2 w-full px-6`}>
          <Text style={tailwind`text-[${theme.text}] font-bold mb-2 text-xl`}>
            {i18n.t("facilities") + ":"}
          </Text>
          <View style={tailwind`flex-row items-center justify-start w-full`}>
            {propertyData.furnished ? (
              <PropertyFacility
                name={i18n.t("furnished")}
                iconName="bed"
                iconType="ionicon"
              />
            ) : (
              <PropertyFacility
                name={i18n.t("unfurnished")}
                iconName="ban"
                iconType="ionicon"
              />
            )}
            {propertyData.garage ? (
              <PropertyFacility
                name={i18n.t("garage")}
                iconName="car"
                iconType="ionicon"
              />
            ) : (
              <></>
            )}
          </View>
        </View>
        <View style={tailwind`w-10.6/12 my-2 mt-4 h-0.5 bg-slate-100`}></View>

        <View style={tailwind`flex justify-center items-center w-full`}>
          <View
            style={tailwind`flex flex-row my-1 w-11/12 items-center justify-center`}
          >
            <View
              style={tailwind`bg-[${theme.primary}] mx-4 rounded-full w-4/12 h-10 flex-row items-center justify-center`}
            >
              <Text style={tailwind`text-[${theme.text}] font-bold text-base`}>
                {i18n.t("governorate")}
              </Text>
            </View>
            <View
              style={tailwind`bg-[${theme.primary}] mx-4 rounded-full w-4/12 h-10 flex-row items-center justify-center`}
            >
              <Text style={tailwind`text-[${theme.text}] font-bold text-sm`}>
                {i18n.t(propertyData.governorate)}
              </Text>
            </View>
          </View>
          <View
            style={tailwind`flex flex-row my-1 w-11/12 items-center justify-center`}
          >
            <View
              style={tailwind`bg-[${theme.primary}] mx-4 rounded-full w-4/12 h-10 flex-row items-center justify-center`}
            >
              <Text style={tailwind`text-[${theme.text}] font-bold text-base`}>
                {i18n.t("municipality")}
              </Text>
            </View>
            <View
              style={tailwind`bg-[${theme.primary}] mx-4 rounded-full w-4/12 h-10 flex-row items-center justify-center`}
            >
              <Text style={tailwind`text-[${theme.text}] font-bold text-sm`}>
                {i18n.t(propertyData.municipality)}
              </Text>
            </View>
          </View>
          <View
            style={tailwind`flex flex-row my-1 w-11/12 items-center justify-center`}
          >
            <View
              style={tailwind`bg-[${theme.primary}] mx-4 rounded-full w-4/12 h-10 flex-row items-center justify-center`}
            >
              <Text style={tailwind`text-[${theme.text}] font-bold text-base`}>
                {i18n.t("district")}
              </Text>
            </View>
            <View
              style={tailwind`bg-[${theme.primary}] mx-4 rounded-full w-4/12 h-10 flex-row items-center justify-center`}
            >
              <Text style={tailwind`text-[${theme.text}] font-bold text-sm`}>
                {i18n.t(propertyData.district)}
              </Text>
            </View>
          </View>

          <View
            style={tailwind`w-11/12 bg-black mt-2 h-60 overflow-hidden rounded-2xl`}
          >
            {propertyData !== null ? (
              <GoogleMap
                mapContainerStyle={{ width: "100%", height: "100%" }}
                options={{
                  minZoom: 10,
                  disableDefaultUI: true,
                  mapTypeControl: false,
                  zoomControl: false,
                  fullscreenControl: false,
                  streetViewControl: false,
                  draggable: true,
                  scrollwheel: false,
                  disableDoubleClickZoom: true,
                  styles: mapStyle,
                  mapTypeId: "roadmap",
                }}
                zoom={10}
                center={{
                  lat: propertyData.coordinates.latitude,
                  lng: propertyData.coordinates.longitude,
                }}
              >
                <OverlayView
                  key={0}
                  position={{
                    lat: propertyData.coordinates.latitude,
                    lng: propertyData.coordinates.longitude,
                  }}
                  mapPaneName={OverlayView.OVERLAY_MOUSE_TARGET}
                  getPixelPositionOffset={(width, height) => ({
                    x: -(width / 2),
                    y: -height,
                  })}
                >
                  <View
                    style={tailwind`flex-col justify-start items-center aspect-1 h-8`}
                  >
                    <Image
                      source={require("../../assets/placeholder.png")}
                      style={tailwind`w-8 h-8`}
                    />
                  </View>
                </OverlayView>
              </GoogleMap>
            ) : (
              <></>
            )}
          </View>
        </View>

        <View
          style={tailwind`mt-3 mb-3 flex items-center justify-center w-full`}
        >
          <PosterProfile navigation={navigation} userData={ownerProfile} />
        </View>
      </View>
    </ScrollView>
  );
}

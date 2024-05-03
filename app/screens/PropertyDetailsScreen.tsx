import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import React, { useEffect, useState } from "react";
import tailwind from "twrnc";
import CustomCarousel from "../components/Display/CustomCarousel";
import { Icon } from "@rneui/base";
import DetailsIcon from "../components/Display/DetailsIcon";
import PosterProfile from "../components/Profile/PosterProfile";
import PropertyFacility from "../components/Display/PropertyFacility";
import { PropertyData, User } from "../context/types";
import {
  addPropertyToUserFavorites,
  getUserProfile,
  removePropertyFromUserFavorites,
} from "../context/actions/userProfileActions";
import MapView, { Marker, PROVIDER_GOOGLE } from "react-native-maps";
import { useDispatch, useSelector } from "react-redux";

export default function PropertyDetailsScreen({ route, navigation }: any) {
  const { propertyData }: { propertyData: PropertyData } = route.params;
  const [ownerProfile, setOwnerProfile] = useState<User>();
  const dispatch = useDispatch<any>();
  const [isFavorited, setIsFavorited] = useState(false);
  const userData = useSelector((state: any) => state.auth).user as User;

  useEffect(() => {
    const fetchOwnerData = async () => {
      const data = await getUserProfile(propertyData.ownerID);
      console.log("ownerData " + JSON.stringify(data));
      setOwnerProfile(data);
    };
    fetchOwnerData();
  }, []);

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

  return (
    <ScrollView>
      <View style={tailwind` flex-col items-center bg-white`}>
        <View style={tailwind` flex-row items-center w-full`}>
          <TouchableOpacity
            onPress={() => {
              navigation.goBack();
            }}
            style={tailwind`ml-3.5 mt-1`}
          >
            <Icon
              size={30}
              name="arrow-back-outline"
              type="ionicon"
              color="#4CBB17"
            />
          </TouchableOpacity>
          <Text style={tailwind` font-bold text-xl ml-5	my-3`}>
            Property Details
          </Text>
        </View>
        <CustomCarousel imageUris={propertyData.images} />
        <View style={tailwind`w-full`}>
          <Text style={tailwind` font-bold text-2xl ml-5	mt-2 mb-1`}>
            {propertyData.title}
          </Text>
        </View>
        <View style={tailwind`flex flex-row items-center w-full`}>
          <View
            style={tailwind`flex items-center justify-center  w-3/12 aspect-6/2 rounded-lg bg-[#EEF4FF] ml-5	`}
          >
            <Text
              style={tailwind`font-bold text-sm text-center text-[#4CBB17]`}
            >
              {propertyData.category}
            </Text>
          </View>
          <View
            style={tailwind`flex items-center justify-center  w-3/12 aspect-6/2 rounded-lg bg-[#EEF4FF] ml-2	`}
          >
            <Text
              style={tailwind` font-bold text-base text-center text-[#4CBB17]`}
            >
              {propertyData.price}
            </Text>
          </View>
          <TouchableOpacity
            onPress={() => {
              handleFavoritesClick();
            }}
            activeOpacity={0.8}
            style={tailwind`flex justify-center ml-auto bg-[#EEF4FF] rounded-full w-12 h-12 mr-7`}
          >
            <Icon
              size={30}
              name={isFavorited ? "heart" : "heart-outline"}
              type="ionicon"
              color="#4CBB17"
            />
          </TouchableOpacity>
        </View>
        <View style={tailwind`flex flex-row w-full items-center  my-2`}>
          <DetailsIcon
            amount={propertyData.pieces.toString()}
            iconName="door-front"
            iconType="MaterialIcons"
            label={"Pieces"}
          />
          <DetailsIcon
            amount={propertyData.floors.toString()}
            iconName="stairs"
            iconType="MaterialIcons"
            label={"Floors"}
          />
          <DetailsIcon
            amount={propertyData.area.toString() + " m"}
            iconName="resize-full-screen"
            iconType="entypo"
            label="Area"
          />
        </View>
        <View style={tailwind`w-10.6/12 my-1 h-0.5 bg-slate-100`}></View>

        {/* <View style={tailwind`w-full px-6`}>
          <Text style={tailwind`font-bold text-2xl`}>Description :</Text>
          <Text style={tailwind`text-slate-600 py-2`}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed eget
            leo in nisl laoreet vestibulum ut in ante. Nulla auctor non sem vel
            blandit. Curabitur semper felis quis augue maximus condimentum.
          </Text>
        </View> */}
        <View style={tailwind`flex flex-col my-2 w-full px-6`}>
          <Text style={tailwind`font-bold mb-2 text-xl`}>Facilities: </Text>
          <View
            style={tailwind`flex flex-row  items-center justify-start w-full`}
          >
            {propertyData.garage ? (
              <PropertyFacility
                name="Garage"
                iconName="car"
                iconType="ionicon"
              />
            ) : (
              ""
            )}
            {propertyData.isNew ? (
              <PropertyFacility name="New" iconName="new" iconType="entypo" />
            ) : (
              <PropertyFacility name="Used" iconName="hand" iconType="entypo" />
            )}
          </View>
        </View>
        <View style={tailwind`w-10.6/12 my-2 mt-4 h-0.5 bg-slate-100`}></View>

        <View style={tailwind`flex justify-center items-center w-full`}>
          <View
            style={tailwind`flex flex-row w-11/12 items-center justify-start`}
          >
            <Icon size={25} color={"#4CBB17"} name="location" type="ionicon" />
            <Text style={tailwind`font-medium text-base`}>
              {propertyData.address}
            </Text>
          </View>
          <View
            style={tailwind`flex flex-row my-1 w-11/12 items-center justify-center`}
          >
            <View
              style={tailwind`bg-[#EEF4FF] mx-4 rounded-full w-4/12 h-10 flex-row items-center justify-center`}
            >
              <Text style={tailwind`font-bold text-base`}>Governorate:</Text>
            </View>
            <View
              style={tailwind`bg-[#EEF4FF] mx-4 rounded-full w-4/12 h-10 flex-row items-center justify-center`}
            >
              <Text style={tailwind`font-bold text-base`}>
                {propertyData.governorate}
              </Text>
            </View>
          </View>
          <View
            style={tailwind`flex flex-row my-1 w-11/12 items-center justify-center`}
          >
            <View
              style={tailwind`bg-[#EEF4FF] mx-4 rounded-full w-4/12 h-10 flex-row items-center justify-center`}
            >
              <Text style={tailwind`font-bold text-base`}>Municipality:</Text>
            </View>
            <View
              style={tailwind`bg-[#EEF4FF] mx-4 rounded-full w-4/12 h-10 flex-row items-center justify-center`}
            >
              <Text style={tailwind`font-bold text-base`}>
                {propertyData.municipality}
              </Text>
            </View>
          </View>
          <View
            style={tailwind`flex flex-row my-1 w-11/12 items-center justify-center`}
          >
            <View
              style={tailwind`bg-[#EEF4FF] mx-4 rounded-full w-4/12 h-10 flex-row items-center justify-center`}
            >
              <Text style={tailwind`font-bold text-base`}>District:</Text>
            </View>
            <View
              style={tailwind`bg-[#EEF4FF] mx-4 rounded-full w-4/12 h-10 flex-row items-center justify-center`}
            >
              <Text style={tailwind`font-bold text-base`}>
                {propertyData.district}
              </Text>
            </View>
          </View>

          <View
            style={tailwind`w-11/12 bg-black mt-2 h-50 overflow-hidden rounded-2xl `}
          >
            {propertyData !== null ? (
              <MapView
                scrollEnabled={false}
                style={tailwind`w-full h-full `}
                provider={PROVIDER_GOOGLE}
                moveOnMarkerPress={false}
                toolbarEnabled={false}
                zoomEnabled={false}
                region={{
                  latitude: propertyData.coordinates.latitude,
                  longitude: propertyData.coordinates.longitude,
                  latitudeDelta: 0.2,
                  longitudeDelta: 0.2,
                }}
              >
                <Marker key={0} coordinate={propertyData.coordinates} />
              </MapView>
            ) : (
              <></>
            )}
          </View>
        </View>

        <View
          style={tailwind`mt-3 mb-3 flex items-center justify-center w-full `}
        >
          <PosterProfile navigation={navigation} userData={ownerProfile} />
        </View>
      </View>
    </ScrollView>
  );
}

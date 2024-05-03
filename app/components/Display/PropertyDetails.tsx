import {
  View,
  Text,
  Image,
  Animated,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import React, { useEffect, useState } from "react";
import tailwind from "twrnc";
import ImagePickerButton from "../Input/ImagePickerButton";
import { Icon } from "@rneui/themed";
import { PropertyData, User } from "../../context/types";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import {
  addPropertyToUserFavorites,
  removePropertyFromUserFavorites,
} from "../../context/actions/userProfileActions";

interface IPropertyDetailsProps {
  navigationObj: any;
  propertyData: PropertyData;
}

export default function PropertyDetails({
  navigationObj,
  propertyData,
}: IPropertyDetailsProps) {
  const userData = useSelector((state: any) => state.auth).user as User;
  const dispatch = useDispatch<any>();
  const [isFavorited, setIsFavorited] = useState(false);

  useEffect(() => {
    if (propertyData.id == null || userData == null) return;
    setIsFavorited(userData.favorites.some((item) => item === propertyData.id));
  }, [userData, propertyData]);

  if (propertyData == undefined) {
    return <ActivityIndicator />;
  }
  if (userData == undefined) {
    return <ActivityIndicator />;
  }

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
    <View
      style={tailwind`flex flex-col justify-center items-center w-full h-32`}
    >
      <TouchableOpacity
        style={tailwind`flex flex-row justify-center items-center pl-1 bg-white w-full h-full`}
        activeOpacity={0.9}
        onPress={() => {
          navigationObj.navigate("PropertyDetails", {
            propertyData: propertyData,
          });
        }}
        // This allows TouchableOpacity to respond to touch events
      >
        <View
          style={tailwind`flex items-center mx-2  justify-center  w-3.5/12 h-full `}
        >
          <Image
            style={tailwind`aspect-1 w-full bg-slate-500 rounded-lg`}
            source={{
              uri: propertyData.images[0],
            }}
          />
        </View>
        <View
          style={tailwind`flex flex-col w-5/12 mt-5 ml-1 h-full justify-start items-start`}
        >
          <Text style={tailwind`font-bold text-sm mb-1`}>
            {propertyData.title}
          </Text>
          <View style={tailwind`flex flex-row`}>
            <View style={tailwind` flex-row items-center justify-center`}>
              <Icon
                name="resize-sharp"
                size={20}
                color={"#4CBB17"}
                type="ionicon"
              />
              <Text
                style={tailwind`text-center text-base mr-1.5 ml-0.3  font-semibold`}
              >
                {propertyData.area}
              </Text>
            </View>

            <View style={tailwind` flex-row items-center justify-center`}>
              <Icon
                name="door-front"
                size={20}
                color={"#4CBB17"}
                type="MaterialIcons"
              />
              <Text
                style={tailwind`text-center text-base mr-1.5 ml-0.3  font-semibold`}
              >
                {propertyData.pieces}
              </Text>
            </View>

            <View style={tailwind`flex-row items-center justify-center`}>
              <Icon
                name="stairs"
                size={20}
                color={"#4CBB17"}
                type="MaterialIcons"
              />
              <Text
                style={tailwind`text-center text-base mr-1.5 ml-0.3  font-semibold`}
              >
                {propertyData.floors}
              </Text>
            </View>
          </View>
          <View style={tailwind`flex flex-row items-center mt-auto mb-4`}>
            <Icon
              name="location-pin"
              size={20}
              color={"#4CBB17"}
              type="MaterialIcons"
            />
            <Text
              style={tailwind`text-center text-sm mr-1.5 ml-0.3  font-semibold`}
            >
              {propertyData.address}
            </Text>
          </View>
        </View>
        <View
          style={tailwind`w-3.5/12 h-full flex flex-col justify-center items-center`}
        >
          <TouchableOpacity
            onPress={() => handleFavoritesClick()}
            activeOpacity={0.8}
            style={tailwind`flex justify-center ml-auto bg-[#EEF4FF] rounded-full w-12 h-12 mr-9`}
          >
            <Icon
              size={30}
              name={isFavorited ? "heart" : "heart-outline"}
              type="ionicon"
              color="#4CBB17"
            />
          </TouchableOpacity>
          <Text style={tailwind`font-bold mt-3 mr-3 text-xl`}>
            {"$" + propertyData.price}
          </Text>
        </View>
      </TouchableOpacity>
    </View>
  );
}

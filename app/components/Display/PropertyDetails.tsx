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
import { Icon } from "@rneui/themed";
import { PropertyData, User } from "../../context/types";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import {
  addPropertyToUserFavorites,
  removePropertyFromUserFavorites,
} from "../../context/actions/userProfileActions";
import { useTheme } from "../../context/themeContext";
import i18n from "../../i18n/I18n";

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
  const { theme } = useTheme();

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
    <View style={tailwind`flex justify-center items-center w-full h-32`}>
      <TouchableOpacity
        style={tailwind`flex flex-row justify-center items-center pl-1 bg-[${theme.primary}] w-full h-full`}
        activeOpacity={0.9}
        onPress={() => {
          navigationObj.navigate("PropertyDetails", {
            propertyData: propertyData,
          });
        }}
        // This allows TouchableOpacity to respond to touch events
      >
        <View
          style={tailwind`flex w-3.5/12 h-full items-center justify-center ml-2 mr-1 `}
        >
          <Image
            style={tailwind` w-full  h-10/12 bg-slate-500 rounded-lg`}
            source={{
              uri: propertyData.images[0],
            }}
          />
        </View>
        <View
          style={tailwind`flex-col w-8.5/12 h-full mt-6 justify-start items-start `}
        >
          <View style={tailwind`flex flex-row  justify-start items-start`}>
            <View style={tailwind`flex flex-col justify-start items-start`}>
              <Text
                style={tailwind`font-bold ml-1 w-38 text-sm mb-1 text-[${theme.text}]`}
              >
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
                    style={tailwind`text-center text-[${theme.text}] text-base mr-1.5 ml-0.3  font-semibold`}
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
                    style={tailwind`text-center text-[${theme.text}] text-base mr-1.5 ml-0.3  font-semibold`}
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
                    style={tailwind`text-center text-[${theme.text}] text-base mr-1.5 ml-0.3  font-semibold`}
                  >
                    {propertyData.floors}
                  </Text>
                </View>
              </View>
            </View>
            <View
              style={tailwind` flex flex-col  justify-start items-center  `}
            >
              <TouchableOpacity
                onPress={() => handleFavoritesClick()}
                activeOpacity={0.8}
                style={tailwind`flex justify-center  bg-[${theme.background}] rounded-full w-10 h-10 `}
              >
                <Icon
                  size={30}
                  name={isFavorited ? "heart" : "heart-outline"}
                  type="ionicon"
                  color="#4CBB17"
                />
              </TouchableOpacity>
              <Text
                style={tailwind`font-bold text-[${theme.text}] mt-1 text-sm`}
              >
                {propertyData.price + " TND"}
              </Text>
            </View>
          </View>
          <View
            style={tailwind` flex-row justify-center ml-1 h-3/12 max-w-10/12 items-center  `}
          >
            <Icon
              name="location-pin"
              size={20}
              color={"#4CBB17"}
              type="MaterialIcons"
            />
            <Text
              style={tailwind` text-[12px] text-[${theme.text}] text-wrap ml-0.4 font-semibold`}
            >
              {i18n.t(propertyData.governorate)}{" "}
              {i18n.t(propertyData.municipality)}{" "}
              {i18n.t(propertyData.district)}{" "}
            </Text>
          </View>
        </View>
      </TouchableOpacity>
    </View>
  );
}

/*
        
          
          
          </View>
          <View style={tailwind`flex-col  justify-center items-start `}>
           
          </View>
        </View>
 */

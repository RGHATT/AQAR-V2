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
import {
  adminApproveAd,
  adminDeclineAd,
} from "../../context/actions/adminActions";
import { adminGetAllPropertyData } from "../../context/actions/adminActions";
import { useTranslation } from "react-i18next";

interface IAdminPropertyDetailsProps {
  navigationObj: any;
  propertyData: PropertyData;
}

export default function AdminPropertyDetails({
  navigationObj,
  propertyData,
}: IAdminPropertyDetailsProps) {
  const userData = useSelector((state: any) => state.auth).user as User;
  const dispatch = useDispatch<any>();
  const [isLoading, setIsLoading] = useState(false);
  const { t } = useTranslation();
  async function handleApproveAD() {
    setIsLoading(true);

    await adminApproveAd(propertyData.id);
    await dispatch(adminGetAllPropertyData((error) => console.error(error)));
    setIsLoading(false);
  }
  async function handleDeclineAD() {
    setIsLoading(true);
    await adminDeclineAd(propertyData.id);
    await dispatch(adminGetAllPropertyData((error) => console.error(error)));

    setIsLoading(false);
  }
  if (isLoading == true || userData == undefined || propertyData == undefined) {
    return <ActivityIndicator />;
  }

  return (
    <View
      style={tailwind`flex flex-col justify-center items-center bg-white pt-2 my-2 w-full h-40`}
    >
      <TouchableOpacity
        style={tailwind`flex flex-row justify-center items-center pl-1  w-full mb-2 h-10/12`}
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
              style={tailwind`text-center text-xs mr-1.5 ml-0.3  font-semibold`}
            >
              {propertyData.address}
            </Text>
          </View>
        </View>
        <View
          style={tailwind`w-3.5/12 h-full flex flex-col justify-center items-center`}
        >
          <Text style={tailwind`font-bold mt-3 mr-3 text-xl`}>
            {"$" + propertyData.price}
          </Text>
        </View>
      </TouchableOpacity>

      {propertyData.pending ? (
        <View style={tailwind`flex-row justify-center pb-2 w-full bg-white`}>
          <TouchableOpacity
            onPress={() => {
              handleApproveAD();
            }}
            style={tailwind`flex items-center justify-center mx-2 w-25 h-10 rounded-full bg-[#009E60]`}
          >
            <Text style={tailwind`text-white font-bold`}>{t("approve")}</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => {
              handleDeclineAD();
            }}
            style={tailwind`flex items-center justify-center mx-2 w-25 h-10 rounded-full bg-[#009E60]`}
          >
            <Text style={tailwind`text-white font-bold`}>{t("decline")}</Text>
          </TouchableOpacity>
        </View>
      ) : propertyData.approved ? (
        <View style={tailwind`flex-row justify-center pb-2 w-full bg-white`}>
          <TouchableOpacity
            onPress={() => {
              handleDeclineAD();
            }}
            style={tailwind`flex items-center justify-center mx-2 w-25 h-10 rounded-full bg-[#009E60]`}
          >
            <Text style={tailwind`text-white font-bold`}>{t("decline")}</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={tailwind`flex-row justify-center pb-2 w-full bg-white`}>
          <TouchableOpacity
            onPress={() => {
              handleApproveAD();
            }}
            style={tailwind`flex items-center justify-center mx-2 w-25 h-10 rounded-full bg-[#009E60]`}
          >
            <Text style={tailwind`text-white font-bold`}>{t("approve")}</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

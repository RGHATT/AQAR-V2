import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import React, { useState } from "react";
import tailwind from "twrnc";
import { Icon } from "@rneui/themed";
import { PropertyData, User } from "../../context/types";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";

import {
  adminApproveAd,
  adminDeclineAd,
} from "../../context/actions/adminActions";
import { adminGetAllPropertyData } from "../../context/actions/adminActions";
import i18n from "../../i18n/I18n";
import { useTheme } from "../../context/themeContext";
import { getAllApprovedPropertyData } from "../../context/actions/propertiesActions";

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
  const { theme } = useTheme();

  const [isLoading, setIsLoading] = useState(false);
  async function handleApproveAD() {
    setIsLoading(true);

    await adminApproveAd(propertyData.id);
    await dispatch(getAllApprovedPropertyData((error) => console.error(error)));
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
    <View style={tailwind`flex justify-center items-center w-full h-45`}>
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
          style={tailwind`flex w-3.5/12  h-full items-center justify-center ml-2 mr-1 `}
        >
          <Image
            style={tailwind` w-full  h-10/12 bg-slate-500 rounded-lg`}
            source={{
              uri: propertyData.images[0],
            }}
          />
        </View>
        <View style={tailwind`flex-col w-8.5/12 h-full mt-2 justify-center `}>
          <View style={tailwind`flex flex-row  justify-start items-start`}>
            <View
              style={tailwind` flex flex-col w-6.5/12  justify-start items-start`}
            >
              <Text
                style={tailwind`font-bold ml-1 mr-0.2 text-sm mb-1 text-[${theme.text}]`}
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
            <View style={tailwind`flex flex-col  justify-center  items-center`}>
              <Text
                style={tailwind`font-bold text-[${theme.text}] mt-1 text-lg`}
              >
                {propertyData.price + " TND"}
              </Text>
            </View>
          </View>
          <View
            style={tailwind`flex-row ml-1 h-3/12 max-w-9/12 items-center  `}
          >
            <Icon
              name="location-pin"
              size={20}
              color={"#4CBB17"}
              type="MaterialIcons"
            />
            <Text
              style={tailwind` text-xs text-[${theme.text}] text-wrap ml-0.4 font-semibold`}
            >
              {propertyData.address}
            </Text>
          </View>
          {propertyData.pending ? (
            <View
              style={tailwind`flex-row justify-center h-8  w-full bg-[${theme.primary}]`}
            >
              <TouchableOpacity
                onPress={() => {
                  handleApproveAD();
                }}
                style={tailwind`flex items-center justify-center mx-2 w-25 h-full rounded-full bg-[${theme.iconPrimary}]`}
              >
                <Text style={tailwind`text-white font-bold`}>
                  {i18n.t("approve")}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => {
                  handleDeclineAD();
                }}
                style={tailwind`flex items-center justify-center mx-2 w-25 h-full rounded-full bg-[${theme.iconPrimary}]`}
              >
                <Text style={tailwind`text-white font-bold`}>
                  {i18n.t("decline")}
                </Text>
              </TouchableOpacity>
            </View>
          ) : propertyData.approved ? (
            <View
              style={tailwind`flex-row justify-center h-8 w-full bg-[${theme.primary}]`}
            >
              <TouchableOpacity
                onPress={() => {
                  handleDeclineAD();
                }}
                style={tailwind`flex items-center justify-center mx-2 w-25 h-full rounded-full bg-[${theme.iconPrimary}]`}
              >
                <Text style={tailwind`text-white font-bold`}>
                  {i18n.t("decline")}
                </Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View
              style={tailwind`flex-row justify-center w-full h-8 bg-[${theme.primary}]`}
            >
              <TouchableOpacity
                onPress={() => {
                  handleApproveAD();
                }}
                style={tailwind`flex items-center justify-center mx-2 w-25 h-full rounded-full bg-[${theme.iconPrimary}]`}
              >
                <Text style={tailwind`text-white font-bold`}>
                  {i18n.t("approve")}
                </Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </TouchableOpacity>
    </View>
  );
}

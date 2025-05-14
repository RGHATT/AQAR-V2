import { View, Text, ScrollView, ActivityIndicator } from "react-native";
import React, { useEffect } from "react";
import tailwind from "twrnc";
import RequestDetails from "./RequestDetails";
import { useSelector } from "react-redux";
import { FiltersData, User } from "../../context/types";
import { useDispatch } from "react-redux";
import { getAllUserRequests } from "../../context/actions/requestsActions";
import { useTheme } from "../../context/themeContext";

export default function AllRequests({ navigation }: any) {
  const requestsData = useSelector((state: any) => state.requests)
    .myRequests as FiltersData[];
  const userData = useSelector((state: any) => state.auth).user as User;
  const dispatch = useDispatch<any>();
  const { theme } = useTheme();

  useEffect(() => {
    dispatch(
      getAllUserRequests(userData.id, (error) => {
        console.error(error);
      })
    );
  }, []);

  if (requestsData == null) {
    return <ActivityIndicator />;
  }

  return (
    <View style={tailwind`bg-[${theme.background}] w-full h-full`}>
      <ScrollView>
        <View style={tailwind` flex-col w-full h-full`}>
          {requestsData.map((data, index) => {
            return (
              <View key={index} style={tailwind`my-3`}>
                <RequestDetails data={data} navigationObj={navigation} />
              </View>
            );
          })}
        </View>
      </ScrollView>
    </View>
  );
}

import { NavigationContainer } from "@react-navigation/native";
import * as Linking from "expo-linking";

const prefix = Linking.createURL("/");
import * as Font from "expo-font";

import MainContainer from "./app/index";
import * as React from "react";
import i18n from "./app/i18n/I18n";
import { ActivityIndicator, View } from "react-native";

export default function App() {
  const linking = {
    prefixes: [prefix],
  };

  return (
    <NavigationContainer linking={linking}>
      <MainContainer />
    </NavigationContainer>
  );
}

import { NavigationContainer } from "@react-navigation/native";

import MainContainer from "./app/index";
import * as React from "react";
import { Provider } from "react-redux";
import store from "./app/context/store";
import tailwind, { useDeviceContext, useAppColorScheme } from "twrnc";
import "./i18n/I18n";

export default function App() {
 
  return (
    <NavigationContainer>
      <MainContainer />
    </NavigationContainer>
  );
}

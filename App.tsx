import { NavigationContainer } from "@react-navigation/native";

import MainContainer from "./app/index";
import * as React from "react";
import i18n from "./app/i18n/I18n";
export default function App() {
  return (
      <NavigationContainer>
        <MainContainer />
      </NavigationContainer>
  );
}

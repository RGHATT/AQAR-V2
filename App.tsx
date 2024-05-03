import { NavigationContainer } from "@react-navigation/native";

import MainContainer from "./app/index";
import * as React from "react";
import { Provider } from "react-redux";
import store from "./app/context/store";
import tailwind, { useDeviceContext, useAppColorScheme } from "twrnc";

export default function App() {
  useDeviceContext(tailwind, {
    // 1️⃣  opt OUT of listening to DEVICE color scheme events
    observeDeviceColorSchemeChanges: false,
    // 2️⃣  and supply an initial color scheme
    initialColorScheme: `light`, // 'light' | 'dark' | 'device'
  });
  const [colorScheme, toggleColorScheme, setColorScheme] =
    useAppColorScheme(tailwind);

  return (
    <NavigationContainer>
      <MainContainer />
    </NavigationContainer>
  );
}

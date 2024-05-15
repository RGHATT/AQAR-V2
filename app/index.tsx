import { View, Text } from "react-native";
import React from "react";
import MainContainer from "./MainContainer";
import { Provider } from "react-redux";
import store from "./context/store";
import i18n from "./i18n/I18n";

export default function index() {
  return (
    <Provider store={store}>
      <MainContainer />
    </Provider>
  );
}

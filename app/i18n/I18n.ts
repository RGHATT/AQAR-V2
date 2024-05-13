import * as Localization from "expo-localization";
import i18n from "i18next";
import ar from "./locales/ar.json";
import en from "./locales/en.json";
import { useState } from "react";

import { initReactI18next } from "react-i18next";

const resources = {
  // list of languages
  en: en,
  ar: ar,
};

i18n
  .use(initReactI18next) // passes i18n down to react-i18next
  .init({
    compatibilityJSON: "v3", //To make it work for Android devices, add this line.
    resources: {
      en: {
        translation: en,
      },
      ar: {
        translation: ar,
      },
    },
    lng: "en", // default language to use.
    // if you're using a language detector, do not define the lng option
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;

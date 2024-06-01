// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import * as firebaseAuth from "firebase/auth";
import {
  inMemoryPersistence,
  setPersistence,
  GoogleAuthProvider,
} from "firebase/auth";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { getStorage } from "firebase/storage";
import { Platform } from "react-native";
//@ts-ignore
import { getReactNativePersistence } from "@firebase/auth/dist/rn/index.js";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
export const firebaseConfig = {
  apiKey: "AIzaSyBMoaTD_y9c5WudLW4yoYLhpv4CL3HBDEg",
  authDomain: "akarat-acedd.firebaseapp.com",
  projectId: "akarat-acedd",
  storageBucket: "akarat-acedd.appspot.com",
  messagingSenderId: "204853505855",
  appId: "1:204853505855:web:4ad7700c73cfdf89cd2d8a",
};

// Initialize Firebase
export const FIREBASE_APP = initializeApp(firebaseConfig);

export const FIREBASE_AUTH = firebaseAuth.initializeAuth(FIREBASE_APP, {
  persistence: getReactNativePersistence(AsyncStorage),
});
export const FIRESTORE_DB = getFirestore(FIREBASE_APP);
export const FIREBASE_STORAGE = getStorage(FIREBASE_APP);

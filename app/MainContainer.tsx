import * as React from "react";
import TabNavigator from "./components/TabNavigator";
import LoginScreen from "./screens/LoginScreen";
import {
  ActivityIndicator,
  Image,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { onAuthStateChanged } from "firebase/auth";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import RegisterScreen from "./screens/RegisterScreen";
import PropertyDetailsScreen from "./screens/PropertyDetailsScreen";
import { FIREBASE_AUTH, FIRESTORE_DB } from "./firebase/config";
import { Provider, useSelector } from "react-redux";
import store from "./context/store";
import { useDispatch } from "react-redux";
import { createContext, useEffect, useState } from "react";
import tailwind, { useAppColorScheme, useDeviceContext } from "twrnc";
import { SET_USER, User } from "./context/types";
import { doc, getDoc } from "firebase/firestore";
import PostHistoryScreen from "./screens/PostHistoryScreen";

export default function MainContainer() {
  const Stack = createNativeStackNavigator();
  const [isSignedIn, setIsSignedIn] = React.useState(false);
  const [initializing, setInitializing] = useState(true);

  const authData = useSelector((state: any) => state.auth);

  const dispatch = useDispatch<any>();
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(FIREBASE_AUTH, async (user) => {
      if (user) {
        console.log(user.email);

        const docSnap = await getDoc(doc(FIRESTORE_DB, "users", user.uid));
        if (docSnap.exists()) {
          console.log("Document data:", docSnap.data());

          const docData = docSnap.data() as User;
          const userData: User = {
            pfp: docData.pfp,
            email: docData.email,
            displayName: docData.displayName,
            id: user.uid,
            isAdmin: docData.isAdmin,
            phoneNumber: docData.phoneNumber,
            favorites: docData.favorites,
          };
          dispatch({
            type: SET_USER,
            payload: userData,
          });
          setIsSignedIn(true);
        } else {
          setIsSignedIn(false);

          console.log("couldn't find document" + user);
        }
      }
      if (initializing) setInitializing(false);
    });

    return () => unsubscribe();
  }, [initializing]);

  if (initializing) {
    return <ActivityIndicator style={tailwind`w-full h-full`} size={60} />;
  }
  return (
    <Stack.Navigator
      initialRouteName={isSignedIn ? "TabNavigator" : "Login"}
      screenOptions={{ headerShown: false }}
    >
      <Stack.Screen name="Login" component={LoginScreen}></Stack.Screen>
      <Stack.Screen name="Register" component={RegisterScreen}></Stack.Screen>
      <Stack.Screen
        name="PropertyDetails"
        component={PropertyDetailsScreen}
      ></Stack.Screen>
      <Stack.Screen
        name="PostHistory"
        component={PostHistoryScreen}
      ></Stack.Screen>

      <Stack.Screen name="TabNavigator" component={TabNavigator}></Stack.Screen>
    </Stack.Navigator>
  );
}

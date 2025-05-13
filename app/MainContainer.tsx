import * as React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import TabNavigator from "./components/TabNavigator";
import LoginScreen from "./screens/LoginScreen";
import RegisterScreen from "./screens/RegisterScreen";
import PropertyDetailsScreen from "./screens/PropertyDetailsScreen";
import PostHistoryScreen from "./screens/PostHistoryScreen";
import ChatListScreen from "./components/Profile/chat_list";
import ChatScreen from "./components/Profile/chat_screen";
import { ActivityIndicator } from "react-native";
import { onAuthStateChanged } from "firebase/auth";
import { FIREBASE_AUTH, FIRESTORE_DB } from "./firebase/config";
import { Provider, useSelector } from "react-redux";
import store from "./context/store";
import { useDispatch } from "react-redux";
import { useEffect, useState } from "react";
import tailwind, { useDeviceContext } from "twrnc";
import { SET_USER, User } from "./context/types";
import { doc, getDoc } from "firebase/firestore";
import { ThemeProvider } from "./context/themeContext";
import i18n from "./i18n/I18n";

// Define RootStackParamList
type RootStackParamList = {
  TabNavigator: undefined;
  Login: undefined;
  Register: undefined;
  PropertyDetails: undefined; // Adjust if params are needed
  PostHistory: undefined;
  messages: undefined;
  Chat: { userId: string; userName: string };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function MainContainer() {
  const [isSignedIn, setIsSignedIn] = React.useState(false);
  const [initializing, setInitializing] = useState(true);
  useDeviceContext(tailwind);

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
            darkMode: docData.darkMode,
            language: docData.language,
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
    <ThemeProvider>
      <Stack.Navigator
        initialRouteName={isSignedIn ? "TabNavigator" : "Login"}
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Register" component={RegisterScreen} />
        <Stack.Screen
          name="PropertyDetails"
          component={PropertyDetailsScreen}
        />
        <Stack.Screen name="PostHistory" component={PostHistoryScreen} />
        <Stack.Screen name="messages" component={ChatListScreen} />
        <Stack.Screen name="Chat" component={ChatScreen} />
        <Stack.Screen name="TabNavigator" component={TabNavigator} />
      </Stack.Navigator>
    </ThemeProvider>
  );
}

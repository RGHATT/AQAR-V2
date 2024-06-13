import { View, Text, Image, ScrollView, ActivityIndicator } from "react-native";
import React, { useEffect, useState } from "react";
import CustomInput from "../components/Input/CustomInput";
import tailwind from "twrnc";
import CustomButton from "../components/Input/CustomButton";
import { googleSignIn, signIn } from "../context/actions/authActions";
import { useDispatch } from "react-redux";
import validator from "validator";
import * as WebBrowser from "expo-web-browser";
import { useIdTokenAuthRequest as useGoogleIdTokenAuthRequest } from "expo-auth-session/providers/google";
import { useTheme } from "../context/themeContext";
//android

WebBrowser.maybeCompleteAuthSession();

export default function LoginScreen({ navigation }: any) {
  const { theme, setTheme } = useTheme();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const dispatch = useDispatch<any>();
  const [validationStatus, setValidationStatus] = useState({
    email: true,
    password: true,
  });

  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [request, googleResponse, promptAsyncGoogle] =
    useGoogleIdTokenAuthRequest({
      webClientId:
        "204853505855-an0s9621l5p61rmu217g99n9goni079s.apps.googleusercontent.com",
    });

  useEffect(() => {
    if (theme.dark) {
      setTheme(false);
    }
  }, []);
  function handleLogin() {
    const newValidationStatus = {
      email: true,
      password: true,
    };
    setValidationStatus(newValidationStatus);
    if (!validator.isEmail(email)) {
      setErrorMessage("This Email is invalid!");
      newValidationStatus.email = false;
      setValidationStatus(newValidationStatus);
      return;
    } else if (password.length < 6) {
      setErrorMessage("Password is too short!");
      newValidationStatus.password = false;
      setValidationStatus(newValidationStatus);
      return;
    }

    setIsLoading(true);

    setErrorMessage("");

    dispatch(
      signIn(
        { email, password },
        () => {
          setIsLoading(false);

          navigation.navigate("TabNavigator");
        },
        () => {
          setErrorMessage("Incorrect login information!");
          setIsLoading(false);
        }
      )
    );
  }

  async function handleLoginWithGoogle() {
    setIsLoading(true);
    setErrorMessage("");
    promptAsyncGoogle();
  }

  useEffect(() => {
    console.log(googleResponse);
    if (googleResponse?.type === "success") {
      const { id_token } = googleResponse.params;
      try {
        // Create a Google credential with the token
        dispatch(
          googleSignIn(
            id_token,
            () => {
              navigation.navigate("TabNavigator");
            },
            (error) => {
              setErrorMessage("Error logging in using google!");
              setIsLoading(false);
              console.log(error);
            }
          )
        );
      } catch (e) {
        setIsLoading(false);
        console.log(e);
      }
    } else {
      setIsLoading(false);
    }
  }, [googleResponse]);

  useEffect(() => {
    const unsubscribe = navigation.addListener("focus", () => {
      // Reset input fields when the component is focused
      setEmail("");
      setPassword("");
    });

    // Cleanup subscription on unmount
    return unsubscribe;
  }, [navigation]);

  return (
    <View style={tailwind`bg-[${theme.background}] h-full w-full`}>
      <ScrollView contentContainerStyle={tailwind``}>
        <View
          style={tailwind`flex-1 flex-col  w-full items-center justify-center bg-[${theme.background}]`}
        >
          <View style={tailwind`flex-col mt-5 items-center justify-center `}>
            <Image
              style={tailwind`aspect-1 w-85 h-full`}
              source={require("../../assets/loginLogo.png")}
            />
          </View>
          <View style={tailwind`flex-col items-center w-full pb-5`}>
            <CustomInput
              secureTextEntry={false}
              keyboardType="default"
              isIncorrect={!validationStatus.email}
              value={email}
              OnChangeText={(val) => setEmail(val)}
              placeholder="Enter your email address"
              label="Email"
            />
            <CustomInput
              secureTextEntry={true}
              keyboardType="default"
              isIncorrect={!validationStatus.password}
              value={password}
              OnChangeText={(val) => setPassword(val)}
              placeholder="Enter you Password"
              label="Password"
            />
            <Text
              style={tailwind`${
                errorMessage ? "" : "absolute"
              } font-bold text-lg text-[#FF5733]`}
            >
              {errorMessage}
            </Text>
            {isLoading && <ActivityIndicator size="large" color="#009E60" />}

            <CustomButton
              disabled={isLoading}
              title="Login"
              color="#009E60"
              onPress={() => {
                handleLogin();
              }}
            />
            <CustomButton
              disabled={isLoading}
              title="Login with Google"
              color="#009E60"
              onPress={async () => {
                await handleLoginWithGoogle();
              }}
            />
            <CustomButton
              disabled={isLoading}
              title="Register"
              color="#009E60"
              onPress={() => {
                navigation.navigate("Register");
              }}
            />
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

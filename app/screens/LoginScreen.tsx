import {
  View,
  Text,
  StyleSheet,
  TextInput,
  Pressable,
  Button,
  ActivityIndicator,
} from "react-native";
import React, { useEffect, useState } from "react";
import CustomInput from "../components/Input/CustomInput";
import { styled } from "nativewind";
import tailwind from "twrnc";
import CustomButton from "../components/Input/CustomButton";
import { googleSignIn, signIn } from "../context/actions/authActions";
import { useDispatch, useSelector } from "react-redux";
import validator from "validator";

export default function LoginScreen({ navigation }: any) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const dispatch = useDispatch<any>();
  const authData = useSelector((state: any) => state.auth);
  const [validationStatus, setValidationStatus] = useState({
    email: true,
    password: true,
  });

  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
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
      signIn({ email, password }, () => {
        setErrorMessage("Incorrect login information!");
        setIsLoading(false);
      })
    );
  }

  function handleLoginWithGoogle() {
    setIsLoading(true);
    setErrorMessage("");
    dispatch(
      googleSignIn(() => {
        setErrorMessage("Incorrect login information!");
        setIsLoading(false);
      })
    );
  }

  useEffect(() => {
    console.log("data changed " + JSON.stringify(authData));
    if (authData.user != null) {
      if (authData.user.isAdmin) {
      } else {
        setIsLoading(false);

        navigation.navigate("TabNavigator");
      }
    }
  }, [authData]);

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
    <View style={tailwind`flex-1 w-full items-center justify-center bg-white`}>
      <Text style={tailwind`text-3xl text-center font-bold mb-4 text-black`}>
        Login to your account
      </Text>
      <CustomInput
        secureTextEntry={false}
        keyboardType="default"
        isIncorrect={true}
        value={email}
        OnChangeText={(val) => setEmail(val)}
        placeholder="Enter your email address"
        label="Email"
      />
      <CustomInput
        secureTextEntry={true}
        keyboardType="numeric"
        isIncorrect={true}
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
      {isLoading && <ActivityIndicator size="large" color="#4882FE" />}

      <CustomButton
        disabled={isLoading}
        title="Login"
        color="#3062C8"
        onPress={() => {
          handleLogin();
        }}
      />
      <CustomButton
        disabled={isLoading}
        title="Login with Google"
        color="#3062C8"
        onPress={() => {
          handleLoginWithGoogle();
        }}
      />
      <CustomButton
        disabled={isLoading}
        title="Register"
        color="#3062C8"
        onPress={() => {
          navigation.navigate("Register");
        }}
      />
    </View>
  );
}

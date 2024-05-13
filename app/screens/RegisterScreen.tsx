import {
  ActivityIndicator,
  View,
  Text,
  ScrollView,
  TextInput,
  Pressable,
  Button,
} from "react-native";
import React, { useState, useEffect } from "react";
import CustomInput from "../components/Input/CustomInput";
import { styled } from "nativewind";
import tailwind from "twrnc";
import CustomButton from "../components/Input/CustomButton";

import { useDispatch } from "react-redux";
import { signup } from "../context/actions/authActions";
import { useSelector } from "react-redux";
import validator from "validator";
import { useTheme } from "../context/themeContext";

export default function RegisterScreen({ navigation }: any) {
  const [displayName, setDisplayName] = useState("");
  const { theme } = useTheme();

  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");

  const [password, setPassword] = useState("");
  const dispatch = useDispatch<any>();

  const [passwordConfirmation, setpasswordConfirmation] = useState("");
  const [validationStatus, setValidationStatus] = useState({
    displayName: true,
    email: true,
    phoneNumber: true,
    password: true,
  });

  const [isLoading, setIsLoading] = React.useState(false);
  const [errorMessage, setErrorMessage] = React.useState("");
  const authData = useSelector((state: any) => state.auth);
  const errorData = useSelector((state: any) => state.auth.error);

  const handleSignUp = () => {
    const newValidationStatus = {
      displayName: true,
      email: true,
      phoneNumber: true,
      password: true,
    };
    setValidationStatus(newValidationStatus);

    if (displayName.length < 4) {
      setErrorMessage("Your name is too short!");
      newValidationStatus.displayName = false;
      setValidationStatus(newValidationStatus);
      return;
    } else if (!validator.isEmail(email)) {
      setErrorMessage("This Email is invalid!");
      newValidationStatus.email = false;
      setValidationStatus(newValidationStatus);

      return;
    } else if (phoneNumber.length < 6) {
      setErrorMessage("Phone number is too short!");
      newValidationStatus.phoneNumber = false;
      setValidationStatus(newValidationStatus);

      return;
    } else if (password.length < 6) {
      setErrorMessage("Password is too short!");
      newValidationStatus.password = false;
      setValidationStatus(newValidationStatus);

      return;
    } else if (password !== passwordConfirmation) {
      setErrorMessage("Passwords don't match!");
      newValidationStatus.password = false;
      setValidationStatus(newValidationStatus);

      return;
    }
    setIsLoading(true);
    setErrorMessage("");

    dispatch(
      signup({ displayName, email, password, phoneNumber }, () => {
        setErrorMessage("Email is already used!");
        setIsLoading(false);
      })
    );
  };

  useEffect(() => {
    console.log("data changed " + JSON.stringify(authData));
    if (authData.user != null) {
      if (authData.user.isAdmin) {
      } else {
        navigation.navigate("TabNavigator");
      }
    }
  }, [authData]);

  return (
    <View
      style={tailwind`flex-1 bg-[${theme.background}] justify-center w-full h-full`}
    >
      <ScrollView
        contentContainerStyle={tailwind`flex-col pt-20 pb-20 w-full items-center justify-center bg-[${theme.background}]`}
      >
        <CustomInput
          secureTextEntry={false}
          keyboardType="default"
          isIncorrect={!validationStatus.displayName}
          value={displayName}
          OnChangeText={(value) => setDisplayName(value)}
          placeholder="Enter your full name"
          label="Name"
        />
        <CustomInput
          secureTextEntry={false}
          keyboardType="default"
          isIncorrect={!validationStatus.email}
          value={email}
          OnChangeText={(value) => setEmail(value)}
          placeholder="Enter your email address"
          label="Email"
        />
        <CustomInput
          secureTextEntry={false}
          keyboardType="numeric"
          isIncorrect={!validationStatus.phoneNumber}
          value={phoneNumber}
          OnChangeText={(value) => setPhoneNumber(value)}
          placeholder="Enter your phone number"
          label="Phone Number"
        />
        <CustomInput
          secureTextEntry={true}
          keyboardType="default"
          isIncorrect={!validationStatus.password}
          value={password}
          OnChangeText={(value) => {
            setPassword(value);
          }}
          placeholder="Enter you Password"
          label="Password"
        />
        <CustomInput
          secureTextEntry={true}
          keyboardType="default"
          isIncorrect={!validationStatus.password}
          value={passwordConfirmation}
          OnChangeText={(value) => setpasswordConfirmation(value)}
          placeholder="Enter you Password"
          label="Confirm Password"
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
          title="Sign up"
          color="#009E60"
          onPress={handleSignUp}
        />
        <CustomButton
          disabled={isLoading}
          title="Login To An Existing Account"
          color="#009E60"
          onPress={() => {
            navigation.navigate("Login");
          }}
        />
        <View style={tailwind`grow`}></View>
      </ScrollView>
    </View>
  );
}

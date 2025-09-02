import {
  View,
  Text,
  Image,
  ScrollView,
  ActivityIndicator,
  TouchableOpacity,
} from "react-native";
import React, { useEffect, useState } from "react";
import CustomInput from "../components/Input/CustomInput";
import tailwind from "twrnc";
import CustomButton from "../components/Input/CustomButton";
import { googleSignIn, signIn } from "../context/actions/authActions";
import { useDispatch, useSelector } from "react-redux";
import validator from "validator";
import { useTheme } from "../context/themeContext";
import * as WebBrowser from "expo-web-browser";
import { makeRedirectUri } from "expo-auth-session";
import * as Application from "expo-application";
import {
  GoogleSignin,
  GoogleSigninButton,
  statusCodes,
} from "@react-native-google-signin/google-signin";
import AlertModal from "../components/Display/AlertModal";
import i18n from "../i18n/I18n";
import ChangeInfo from "../components/Input/ChangeInfo";
import { FIREBASE_AUTH } from "../firebase/config";
import { sendPasswordResetEmail } from "firebase/auth";
import auth from "@react-native-firebase/auth";

WebBrowser.maybeCompleteAuthSession();

//android
export default function LoginScreen({ navigation }: any) {
  const { theme, setTheme } = useTheme();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const dispatch = useDispatch<any>();
  const [updateInfoError, setUpdateInfoError] = useState("");
  const [updateInfoLoading, setUpdateInfoLoading] = useState(false);

  const [validationStatus, setValidationStatus] = useState({
    email: true,
    password: true,
  });
  const [resetEmailSentVisible, setResetEmailSentVisible] = useState(false);
  const [enterResetEmailVisible, setEnterResetEmailVisible] = useState(false);

  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [resetEmail, setResetEmail] = useState("");

  useEffect(() => {
    if (theme.dark) {
      setTheme(false);
    }
    GoogleSignin.configure({
      webClientId:
        "204853505855-an0s9621l5p61rmu217g99n9goni079s.apps.googleusercontent.com",
      offlineAccess: true,
      scopes: ["profile", "email"],
    });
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
  async function handleSendResetEmail() {
    setUpdateInfoLoading(true);
    const res = await sendPasswordResetEmail(FIREBASE_AUTH, resetEmail)
      .then(function () {
        // Password reset email sent.
        setEnterResetEmailVisible(false);
        setUpdateInfoLoading(false);
        setResetEmailSentVisible(true);
        setResetEmail("");
      })
      .catch(function (error) {
        setUpdateInfoLoading(false);
        // Error occurred. Inspect error.code.
        setUpdateInfoError("The email entered is Incorrect");
      });
  }

  async function handleLoginWithGoogle() {
    setIsLoading(true);
    setErrorMessage("");
    try {
      await GoogleSignin.hasPlayServices({
        showPlayServicesUpdateDialog: true,
      });
      const { idToken } = await GoogleSignin.signIn();
      const googleCredential = auth.GoogleAuthProvider.credential(idToken);
      await auth().signInWithCredential(googleCredential);
      setIsLoading(false);
      navigation.navigate("TabNavigator");
    } catch (error: any) {
      setIsLoading(false);
      if (error.code === statusCodes.SIGN_IN_CANCELLED) {
        setErrorMessage("Google Sign-In was cancelled");
      } else if (error.code === statusCodes.IN_PROGRESS) {
        setErrorMessage("Sign-In is already in progress");
      } else if (error.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) {
        setErrorMessage("Google Play Services not available");
      } else {
        setErrorMessage("Error logging in with Google: " + error.message);
        console.error(error);
      }
    }
  }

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
        <AlertModal
          OnSubmit={() => setResetEmailSentVisible(false)}
          titleText={i18n.t(
            "an email with the password reset details was sent to your account"
          )}
          modalVisible={resetEmailSentVisible}
        />

        <ChangeInfo
          onlyNumbersInput={false}
          errorMessage={updateInfoError}
          isLoading={updateInfoLoading}
          OnSubmit={handleSendResetEmail}
          titleText={i18n.t("enter your email address")}
          onChangeText={(val: string) => setResetEmail(val)}
          textValue={resetEmail}
          inputPlaceholder={i18n.t("email address")}
          setModalVisible={setEnterResetEmailVisible}
          modalVisible={enterResetEmailVisible}
        />
        <View
          style={tailwind`flex-1 flex-col  w-full items-center justify-center bg-[${theme.background}]`}
        >
          <View
            style={tailwind`flex-col mt-5 items-center justify-center w-full h-70`}
          >
            <Image
              style={tailwind`aspect-1 h-full`}
              source={require("../../assets/loginLogo.png")}
            />
          </View>
          <View style={tailwind`flex-col items-center w-full`}>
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
            <TouchableOpacity
              onPress={() => {
                setEnterResetEmailVisible(true);
              }}
              style={tailwind`py-4`}
            >
              <Text style={tailwind`text-base font-bold text-[#009E60]`}>
                Forgot your password?
              </Text>
            </TouchableOpacity>
            <View
              style={tailwind`w-full flex-row items-center gap-1.5  justify-center`}
            >
              <View
                style={tailwind`h-0.5 rounded-full w-3/12 bg-slate-400`}
              ></View>
              <Text style={tailwind`text-sm font-bold text-slate-400`}>
                Or Continue with
              </Text>
              <View
                style={tailwind`h-0.5 rounded-full w-3/12 bg-slate-400`}
              ></View>
            </View>
            <View style={tailwind`flex items-center w-10/12 mt-3`}>
              <TouchableOpacity
                disabled={isLoading}
                activeOpacity={0.9}
                style={tailwind`rounded-full flex border border-slate-400 flex-col items-center justify-center  w-3/12 h-12 bg-white`}
                accessibilityLabel="Learn more about this purple button"
                onPress={async () => {
                  await handleLoginWithGoogle();
                }}
              >
                <View style={tailwind`w-6 h-6`}>
                  <Image
                    style={tailwind`aspect-1 h-full`}
                    source={require("../../assets/google.png")}
                  />
                </View>
              </TouchableOpacity>
            </View>
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => {
                navigation.navigate("Register");
              }}
              style={tailwind`flex-row gap-2 py-4`}
            >
              <Text style={tailwind`text-base font-bold text-slate-400`}>
                Don't have an account?
              </Text>
              <Text style={tailwind`text-base font-bold text-[#009E60]`}>
                Sign up
              </Text>
            </TouchableOpacity>
            {/* <CustomButton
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
            /> */}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

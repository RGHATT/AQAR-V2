import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Switch,
  ScrollView,
} from "react-native";
import React, { useEffect, useState } from "react";
import tailwind, { useAppColorScheme } from "twrnc";
import FontAwesome from "react-native-vector-icons/FontAwesome";
import { Icon } from "@rneui/base";
import { useDispatch } from "react-redux";
import { logout } from "../context/actions/authActions";
import { useSelector } from "react-redux";
import { User } from "../context/types";
import ChangeInfo from "../components/Input/ChangeInfo";
import {
  updatePhoneNumber,
  updateUserImage,
  updateUserName,
} from "../context/actions/userProfileActions";
import ConfirmationModal from "../components/Input/ConfirmationModal";

import { sendPasswordResetEmail } from "firebase/auth";
import { FIREBASE_AUTH } from "../firebase/config";
import AlertModal from "../components/Display/AlertModal";
import * as ImagePicker from "expo-image-picker";

const ProfileScreen = ({ navigation }: any) => {
  const dispatch = useDispatch<any>();
  const userData = useSelector((state: any) => state.auth).user as User;
  const [changeNumberVisible, setChangeNumberVisible] = useState(false);
  const [changeNameVisible, setChangeNameVisible] = useState(false);
  const [changePasswordVisible, setChangePasswordVisible] = useState(false);
  const [logoutConfVisible, setLogoutConfVisible] = useState(false);

  const [newPhoneNumber, setNewPhoneNumber] = useState("");
  const [newName, setNewName] = useState("");
  const [newImageSrc, setNewImageSrc] = useState<string[]>([]);
  const [updateInfoLoading, setUpdateInfoLoading] = useState(false);
  const [updateInfoError, setUpdateInfoError] = useState("");
  const [alertVisible, setAlertVisible] = useState(false);
  const [colorScheme, toggleColorScheme, setColorScheme] =
    useAppColorScheme(tailwind);

  function handleLogout() {
    dispatch(logout());
    navigation.navigate("Login");
  }

  async function handleChangePhone() {
    setUpdateInfoLoading(true);
    setUpdateInfoError("");

    if (newPhoneNumber.length < 6) {
      setUpdateInfoError("Phone number is too short!");
      setUpdateInfoLoading(false);
      return;
    }
    await dispatch(
      updatePhoneNumber(userData.id, newPhoneNumber, () => {
        setUpdateInfoError("Error updating phoneNumber");
        setUpdateInfoLoading(false);
      })
    );
    setUpdateInfoLoading(false);
    setChangeNumberVisible(false);
  }

  async function handleChangeUserName() {
    setUpdateInfoLoading(true);
    setUpdateInfoError("");

    if (newName.length < 6) {
      setUpdateInfoError("This name is too short!");
      setUpdateInfoLoading(false);
      return;
    }
    await dispatch(
      updateUserName(userData.id, newName, () => {
        setUpdateInfoError("Error updating user name!");
        setUpdateInfoLoading(false);
      })
    );
    setUpdateInfoLoading(false);
    setChangeNameVisible(false);
  }
  async function handlePasswordReset() {
    setUpdateInfoLoading(true);

    await sendPasswordResetEmail(FIREBASE_AUTH, userData.email);
    setChangePasswordVisible(false);
    setUpdateInfoLoading(false);
    setAlertVisible(true);
  }

  const selectImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== "granted") {
      console.log("Permission denied!");
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsMultipleSelection: true,
      quality: 1,
      selectionLimit: 1,
    });

    if (result.assets != undefined) {
      let uris: string[] = [];
      for (const asset of result.assets) {
        uris.push(asset.uri);
      }
      setNewImageSrc(uris);
      await dispatch(
        updateUserImage(userData.id, uris[0], (error) => {
          console.error(error);
        })
      );
    }
  };

  function titleCase(str: string) {
    var splitStr = str.toLowerCase().split(" ");
    for (var i = 0; i < splitStr.length; i++) {
      // You do not need to check if i is larger than splitStr length, as your for does that for you
      // Assign it back to the array
      splitStr[i] =
        splitStr[i].charAt(0).toUpperCase() + splitStr[i].substring(1);
    }
    // Directly return the joined string
    return splitStr.join(" ");
  }

  return (
    <View
      style={tailwind`flex-col items-center w-full h-full bg-white dark:bg-[#181A1F]`}
    >
      <AlertModal
        OnSubmit={() => setAlertVisible(false)}
        titleText="An email with the password reset details was sent to your account"
        modalVisible={alertVisible}
      />

      <ChangeInfo
        onlyNumbersInput={true}
        errorMessage={updateInfoError}
        isLoading={updateInfoLoading}
        OnSubmit={handleChangePhone}
        titleText={"Enter your new phone number"}
        onChangeText={(val: string) => setNewPhoneNumber(val)}
        textValue={newPhoneNumber}
        inputPlaceholder={"phone number"}
        setModalVisible={setChangeNumberVisible}
        modalVisible={changeNumberVisible}
      />
      <ChangeInfo
        onlyNumbersInput={false}
        errorMessage={updateInfoError}
        isLoading={updateInfoLoading}
        OnSubmit={handleChangeUserName}
        titleText={"Enter your new name"}
        onChangeText={(val: string) => setNewName(val)}
        textValue={newName}
        inputPlaceholder={"New name"}
        setModalVisible={setChangeNameVisible}
        modalVisible={changeNameVisible}
      />
      <ConfirmationModal
        errorMessage={updateInfoError}
        isLoading={updateInfoLoading}
        OnSubmit={handlePasswordReset}
        titleText={"Are you sure you want to reset your password?"}
        setModalVisible={setChangePasswordVisible}
        modalVisible={changePasswordVisible}
      />
      <ConfirmationModal
        setModalVisible={setLogoutConfVisible}
        modalVisible={logoutConfVisible}
        errorMessage=""
        isLoading={false}
        OnSubmit={handleLogout}
        titleText="Are you sure you want to logout?"
      />

      <View style={tailwind`flex-row self-start items-center p-5`}>
        <Text style={tailwind`font-bold text-2xl text-black dark:text-white`}>
          Profile
        </Text>
      </View>
      <View style={tailwind`flex-col items-center w-full`}>
        <TouchableOpacity onPress={() => selectImage()} activeOpacity={0.9}>
          <Image
            style={tailwind`aspect-1 w-30 rounded-full`}
            source={{
              uri: userData?.pfp,
            }}
          />
          <FontAwesome
            style={tailwind`absolute top-22 left-23`}
            color={"#4CBB17"}
            size={30}
            name="pencil-square"
          />
        </TouchableOpacity>

        <Text
          style={tailwind`my-2 font-bold text-2xl text-black dark:text-white`}
        >
          {userData !== null ? titleCase(userData.displayName) : ""}
        </Text>
      </View>
      <View style={tailwind`w-11/12 h-0.5 rounded-full bg-slate-200`}></View>
      <ScrollView>
        <TouchableOpacity
          onPress={() => {
            navigation.navigate("PostHistory", { uid: userData.id });
          }}
          //  activeOpacity={0.9}
          style={tailwind`flex-row  w-full px-8 pt-7 items-center`}
        >
          <View style={tailwind` flex items-center justify-center w-15 h-10`}>
            <FontAwesome
              size={30}
              color={colorScheme == "dark" ? "#FFFFFF" : "#000000"}
              name="history"
            />
          </View>
          <Text
            style={tailwind`ml-5 font-semibold text-base text-black dark:text-white`}
          >
            View post history
          </Text>
          <View style={tailwind`ml-auto`}>
            <Icon
              size={30}
              color={colorScheme == "dark" ? "#FFFFFF" : "#000000"}
              name="chevron-forward"
              type="ionicon"
            />
          </View>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => {
            setUpdateInfoError("");
            setNewPhoneNumber("");
            setChangeNumberVisible(true);
          }}
          //  activeOpacity={0.9}
          style={tailwind`flex-row  w-full px-8 pt-8 items-center`}
        >
          <View style={tailwind` flex items-center justify-center w-15 h-10`}>
            <Icon
              size={30}
              color={colorScheme == "dark" ? "#FFFFFF" : "#000000"}
              name="phone"
              type="enttypo"
            />
          </View>

          <Text
            style={tailwind`ml-5 font-semibold text-base text-black dark:text-white`}
          >
            Change phone number
          </Text>
          <View style={tailwind`ml-auto`}>
            <Icon
              size={32}
              color={colorScheme == "dark" ? "#FFFFFF" : "#000000"}
              name="chevron-forward"
              type="ionicon"
            />
          </View>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => {
            setUpdateInfoError("");
            setNewName("");
            setChangeNameVisible(true);
          }}
          //  activeOpacity={0.9}
          style={tailwind`flex-row  w-full px-8 pt-8 items-center`}
        >
          <View style={tailwind` flex items-center justify-center w-15 h-10`}>
            <FontAwesome
              color={colorScheme == "dark" ? "#FFFFFF" : "#000000"}
              size={30}
              name="user"
            />
          </View>

          <Text
            style={tailwind`ml-5 font-semibold text-base text-black dark:text-white`}
          >
            Change user name
          </Text>
          <View style={tailwind`ml-auto`}>
            <Icon
              size={30}
              color={colorScheme == "dark" ? "#FFFFFF" : "#000000"}
              name="chevron-forward"
              type="ionicon"
            />
          </View>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => setChangePasswordVisible(true)}
          //  activeOpacity={0.9}
          style={tailwind`flex-row  w-full px-8 pt-8 items-center`}
        >
          <View style={tailwind` flex items-center justify-center w-15 h-10`}>
            <Icon
              size={30}
              color={colorScheme == "dark" ? "#FFFFFF" : "#000000"}
              name="password"
              type="materialicon"
            />
          </View>

          <Text
            style={tailwind`ml-5 font-semibold text-base text-black dark:text-white`}
          >
            Reset password
          </Text>
          <View style={tailwind`ml-auto`}>
            <Icon
              size={30}
              color={colorScheme == "dark" ? "#FFFFFF" : "#000000"}
              name="chevron-forward"
              type="ionicon"
            />
          </View>
        </TouchableOpacity>
        <TouchableOpacity
          //  activeOpacity={0.9}
          onPress={() => {
            console.log(userData.pfp);
            // toggleColorScheme();
          }}
          style={tailwind`flex-row  w-full px-8 pt-8 items-center`}
        >
          <View style={tailwind` flex items-center justify-center w-15 h-10`}>
            <Icon
              size={30}
              color={colorScheme == "dark" ? "#FFFFFF" : "#000000"}
              name="light-down"
              type="entypo"
            />
          </View>
          <Text
            style={tailwind`ml-5 font-semibold text-base text-black dark:text-white`}
          >
            Dark Mode
          </Text>
          <View style={tailwind`ml-auto`}>
            <Switch
              style={{ transform: [{ scaleX: 1.5 }, { scaleY: 1.5 }] }}
              trackColor={{ false: "#EEEEEE", true: "#FFFFFF" }}
              thumbColor={colorScheme == "dark" ? "#4CBB17" : "#808080"}
              ios_backgroundColor="#3e3e3e"
              //    onValueChange={(val) => toggleColorScheme()}
              value={colorScheme == "dark"}
            />
          </View>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => setLogoutConfVisible(true)}
          //  activeOpacity={0.9}
          style={tailwind`flex-row  w-full px-8 pt-8 items-center`}
        >
          <View style={tailwind` flex items-center justify-center w-15 h-10`}>
            <Icon
              size={30}
              color={colorScheme == "dark" ? "#FFFFFF" : "#000000"}
              style={tailwind`pl-2`}
              name="logout"
              type="MaterialIcons"
            />
          </View>

          <Text
            style={tailwind`ml-5 font-semibold text-base text-black dark:text-white`}
          >
            Logout
          </Text>
          <View style={tailwind`ml-auto`}>
            <Icon
              size={30}
              color={colorScheme == "dark" ? "#FFFFFF" : "#000000"}
              name="chevron-forward"
              type="ionicon"
            />
          </View>
        </TouchableOpacity>
        <TouchableOpacity
          //  activeOpacity={0.9}
          style={tailwind`flex-row  w-full pb-8 px-8 pt-8 items-center`}
        >
          <View style={tailwind` flex items-center justify-center w-15 h-10`}>
            <Icon
              color={"#FA706F"}
              size={30}
              style={tailwind``}
              name="delete"
              type="MaterialIcons"
            />
          </View>

          <Text style={tailwind`ml-5 font-semibold text-base text-[#FA706F] `}>
            Delete Account
          </Text>
          <View style={tailwind`ml-auto`}>
            <Icon
              color={"#FA706F"}
              size={32}
              name="chevron-forward"
              type="ionicon"
            />
          </View>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

export default ProfileScreen;

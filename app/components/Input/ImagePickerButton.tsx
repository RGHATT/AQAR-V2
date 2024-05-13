import { View, Text, TouchableOpacity, Image } from "react-native";
import React, { useState } from "react";
import tailwind from "twrnc";
import Ionicons from "react-native-vector-icons/Ionicons";
import {
  launchCamera,
  Asset,
  launchImageLibrary,
} from "react-native-image-picker";
import * as MediaLibrary from "expo-media-library";
import * as ImagePicker from "expo-image-picker";
import { useTheme } from "../../context/themeContext";

interface IImagePickerButtonProps {
  index: number;
  selectedImagesSrc: string[];
  setSelectedImagesSrc: (val: string[]) => void;
}

export default function ImagePickerButton({
  index,
  selectedImagesSrc,
  setSelectedImagesSrc,
}: IImagePickerButtonProps) {
    const { theme } = useTheme();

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
      selectionLimit: 6,
    });

    if (result.assets != undefined) {
      let uris: string[] = [];
      for (const asset of result.assets) {
        uris.push(asset.uri);
      }
      setSelectedImagesSrc(uris);
    }
  };

  return (
    <View style={tailwind`w-3.2/12 m-1.5 aspect-square`}>
      <TouchableOpacity
        onPress={() => {
          selectImage();
        }}
        activeOpacity={0.9}
        style={tailwind`rounded-xl flex shadow flex-col items-center justify-center  w-full h-full bg-[${theme.primary}]`}
        accessibilityLabel="Learn more about this purple button"
      >
        {selectedImagesSrc.length > index ? (
          <Image
            style={tailwind` w-full h-full rounded-xl`}
            source={{
              uri: selectedImagesSrc[index],
            }}
          />
        ) : (
          <Ionicons name="image" size={25} color="green" />
        )}
      </TouchableOpacity>
    </View>
  );
}

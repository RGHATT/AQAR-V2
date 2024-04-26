import { MarkerData, PropertyType } from "../types/Types";

export const INITIAL_REGION = {
  latitude: 36.841051634371716,
  longitude: 10.207817343980363,
  latitudeDelta: 5,
  longitudeDelta: 5,
};

export const markers: MarkerData[] = [
  {
    latitude: 36.841051634371716,
    longitude: 10.207817343980363,
    latitudeDelta: 5,
    longitudeDelta: 5,
    type: PropertyType.Apartment,
    price: 2000,
  },
  {
    latitude: 36.221051634371716,
    longitude: 10.207817343980363,
    latitudeDelta: 5,
    longitudeDelta: 5,
    type: PropertyType.Building,
    price: 5500,
  },
  {
    latitude: 32.941051634371716,
    longitude: 10.707817343980363,
    latitudeDelta: 5,
    longitudeDelta: 5,
    type: PropertyType.Chalet,
    price: 9850,
  },
];


 export const governorateData = [
   { key: "1", value: "Mobiles", disabled: true },
   { key: "2", value: "Appliances" },
   { key: "3", value: "Cameras" },
   { key: "4", value: "Computers", disabled: true },
   { key: "5", value: "Vegetables" },
   { key: "6", value: "Diary Products" },
   { key: "7", value: "Drinks" },
 ];
 export const municipalityData = [
   { key: "1", value: "Mobiles", disabled: true },
   { key: "2", value: "Appliances" },
   { key: "3", value: "Cameras" },
   { key: "4", value: "Computers", disabled: true },
   { key: "5", value: "Vegetables" },
   { key: "6", value: "Diary Products" },
   { key: "7", value: "Drinks" },
 ];
 export const districtData = [
   { key: "1", value: "Mobiles", disabled: true },
   { key: "2", value: "Appliances" },
   { key: "3", value: "Cameras" },
   { key: "4", value: "Computers", disabled: true },
   { key: "5", value: "Vegetables" },
   { key: "6", value: "Diary Products" },
   { key: "7", value: "Drinks" },
 ];

import { LatLng } from "react-native-maps";

export const SET_ADMINALLPROPERTIES = "SET_ADMINALLPROPERTIES";

export const SET_ALLPROPERTIES = "SET_ALLPROPERTIES";
export const SET_FAVORITES = "SET_FAVORITES";
export const SET_MYREQUESTS = "SET_MYREQUESTS";
export const SET_USER = "SET_USER";
export const SIGN_OUT = "SIGN_OUT";
export const SET_LOADING = "SET_LOADING";
export const SET_ERROR = "SET_ERROR";
export const NEED_VERIFICATION = "NEED_VERIFICATION";
export const SET_SUCCESS = "SET_SUCCESS";

export interface User {
  pfp: string;
  displayName: string;
  email: string;
  id: string;
  isAdmin: boolean;
  phoneNumber: string;
  favorites: string[];
  darkMode: boolean;
  language:string;
}

export interface PropertyData {
  id: string;
  images: string[];
  category: string;
  coordinates: LatLng;
  governorate: string;
  municipality: string;
  district: string;
  address: string;
  title: string;
  description: string;
  price: number;
  area: number;
  pieces: number;
  floors: number;
  garage: boolean;
  furnished: boolean;
  approved: boolean;
  pending: boolean;
  ownerID: string;
}

export interface FiltersData {
  id: string
  ownerID: string;
  category: string;
  governorate: string;
  municipality: string;
  district: string;
  priceLow: number;
  priceHigh: number;
  areaLow: number;
  areaHigh: number;
  piecesLow: number;
  piecesHigh: number;
  garage: boolean;
  furnished: boolean;
}

export type MarkerData = {
  latitude: number;
  longitude: number;
  latitudeDelta: number;
  longitudeDelta: number;
  propertyData: PropertyData;
};

export interface AuthState {
  user: User | null;
  authenticated: boolean;
  loading: boolean;
  error: string;
  needVerification: boolean;
  success: string;
}

export interface SignUpData {
  displayName: string;

  email: string;
  password: string;
  phoneNumber: string;
}

export interface SignInData {
  email: string;
  password: string;
}

// Actions

interface SET_ALLPROPERTIES {
  type: typeof SET_ALLPROPERTIES;
  payload: PropertyData[];
}

interface SET_ADMINALLPROPERTIES {
  type: typeof SET_ADMINALLPROPERTIES;
  payload: PropertyData[];
}

interface SET_FAVORITES {
  type: typeof SET_FAVORITES;
  payload: PropertyData[];
}
interface SET_REQUESTS {
  type: typeof SET_MYREQUESTS;
  payload: FiltersData[];
}

interface SetUserAction {
  type: typeof SET_USER;
  payload: User;
}

interface SetLoadingAction {
  type: typeof SET_LOADING;
  payload: boolean;
}

interface SignOutAction {
  type: typeof SIGN_OUT;
}

interface SetErrorAction {
  type: typeof SET_ERROR;
  payload: string;
}

interface NeedVerificationAction {
  type: typeof NEED_VERIFICATION;
}

interface SetSuccessAction {
  type: typeof SET_SUCCESS;
  payload: string;
}

export type AdminAction = SET_ADMINALLPROPERTIES | SetErrorAction;

export type PropertyAction = SET_ALLPROPERTIES | SET_FAVORITES | SetErrorAction;

export type AuthAction =
  | SetUserAction
  | SetLoadingAction
  | SignOutAction
  | SetErrorAction
  | NeedVerificationAction
  | SetSuccessAction;

export type RequestsAction = SET_REQUESTS | SetErrorAction;

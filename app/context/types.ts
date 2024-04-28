import { LatLng } from "react-native-maps";

export const SET_ALLPROPERTIES = "SET_ALLPROPERTIES";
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
  price: number;
  area: number;
  pieces: number;
  floors: number;
  garage: boolean;
  isNew: boolean;
  approved: boolean;
  ownerID: string;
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

export type PropertyAction = SET_ALLPROPERTIES | SetErrorAction;

export type AuthAction =
  | SetUserAction
  | SetLoadingAction
  | SignOutAction
  | SetErrorAction
  | NeedVerificationAction
  | SetSuccessAction;

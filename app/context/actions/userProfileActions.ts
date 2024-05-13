import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  UserCredential,
  signOut,
  GoogleAuthProvider,
  signInWithCredential,
} from "firebase/auth";
import {
  FIREBASE_APP,
  FIREBASE_AUTH,
  FIRESTORE_DB,
} from "../../firebase/config";
import store from "../store";
import { Dispatch, UnknownAction } from "redux";
import { ThunkAction } from "redux-thunk";
import {
  SignUpData,
  AuthAction,
  SET_USER,
  User,
  SET_LOADING,
  SIGN_OUT,
  SignInData,
  SET_ERROR,
  NEED_VERIFICATION,
  SET_SUCCESS,
} from "../types";
import { RootState } from "../reducers";
import {
  doc,
  getDoc,
  serverTimestamp,
  setDoc,
  updateDoc,
} from "firebase/firestore";
import {
  getBlobFromUri,
  setFavoritedPropertyData,
  uploadImageBlob,
} from "./propertiesActions";

export const updatePhoneNumber = (
  uid: string,
  newPhoneNumber: string,
  onError: () => void
): ThunkAction<void, RootState, null, AuthAction> => {
  return async (dispatch) => {
    try {
      const docSnap = await getDoc(doc(FIRESTORE_DB, "users", uid));
      const data = docSnap.data() as User;
      await updateDoc(docSnap.ref, {
        phoneNumber: newPhoneNumber,
      });

      const userData: User = {
        pfp: data.pfp,
        email: data.email,
        displayName: data.displayName,
        id: data.id,
        isAdmin: data.isAdmin,
        phoneNumber: newPhoneNumber,
        favorites: data.favorites,
        darkMode: data.darkMode,
        language: data.language,
      };
      dispatch({
        type: SET_USER,
        payload: userData,
      });
    } catch (error: any) {
      onError();
      dispatch({
        type: SET_ERROR,
        payload: error.message,
      });
    }
  };
};

export const updateUserName = (
  uid: string,
  newUserName: string,
  onError: () => void
): ThunkAction<void, RootState, null, AuthAction> => {
  return async (dispatch) => {
    try {
      const docSnap = await getDoc(doc(FIRESTORE_DB, "users", uid));
      const data = docSnap.data() as User;
      await updateDoc(docSnap.ref, {
        phoneNumber: newUserName,
      });

      const userData: User = {
        pfp: data.pfp,
        email: data.email,
        displayName: newUserName,
        id: data.id,
        isAdmin: data.isAdmin,
        phoneNumber: data.phoneNumber,
        favorites: data.favorites,
        darkMode: data.darkMode,
        language: data.language,
      };
      dispatch({
        type: SET_USER,
        payload: userData,
      });
    } catch (error: any) {
      onError();
      dispatch({
        type: SET_ERROR,
        payload: error.message,
      });
    }
  };
};

export const updateUserImage = (
  uid: string,
  imageSrc: string,
  onError: (error: any) => void
): ThunkAction<void, RootState, null, AuthAction> => {
  return async (dispatch) => {
    try {
      const blob = await getBlobFromUri(imageSrc);
      const imageDownloadURL = await uploadImageBlob(blob);

      const docSnap = await getDoc(doc(FIRESTORE_DB, "users", uid));
      const data = docSnap.data() as User;
      await updateDoc(docSnap.ref, {
        pfp: imageDownloadURL,
      });

      const userData: User = {
        pfp: imageSrc,
        email: data.email,
        displayName: data.displayName,
        id: data.id,
        isAdmin: data.isAdmin,
        phoneNumber: data.phoneNumber,
        favorites: data.favorites,
        darkMode: data.darkMode,
        language: data.language,
      };
      dispatch({
        type: SET_USER,
        payload: userData,
      });
    } catch (error: any) {
      onError(error);
      dispatch({
        type: SET_ERROR,
        payload: error.message,
      });
    }
  };
};

export async function getUserProfile(uid: string) {
  const docSnap = await getDoc(doc(FIRESTORE_DB, "users", uid));
  return docSnap.data() as User;
}

export const addPropertyToUserFavorites = (
  uid: string,
  propertyID: string,
  onError: (error: any) => void
): ThunkAction<void, RootState, null, AuthAction> => {
  return async (dispatch) => {
    try {
      const docSnap = await getDoc(doc(FIRESTORE_DB, "users", uid));
      const data = docSnap.data() as User;

      data.favorites.push(propertyID);
      await updateDoc(docSnap.ref, {
        favorites: data.favorites,
      });

      const userData: User = {
        pfp: data.pfp,
        email: data.email,
        displayName: data.displayName,
        id: data.id,
        isAdmin: data.isAdmin,
        phoneNumber: data.phoneNumber,
        favorites: data.favorites,
        darkMode: data.darkMode,
        language: data.language,
      };
      dispatch({
        type: SET_USER,
        payload: userData,
      });
      dispatch(setFavoritedPropertyData(data.favorites, () => {}));
    } catch (error: any) {
      onError(error);
      dispatch({
        type: SET_ERROR,
        payload: error.message,
      });
    }
  };
};

export const removePropertyFromUserFavorites = (
  uid: string,
  propertyID: string,
  onError: (error: any) => void
): ThunkAction<void, RootState, null, AuthAction> => {
  return async (dispatch) => {
    try {
      const docSnap = await getDoc(doc(FIRESTORE_DB, "users", uid));
      const data = docSnap.data() as User;

      const index = data.favorites.indexOf(propertyID);
      if (index > -1) {
        // only splice array when item is found
        data.favorites.splice(index, 1); // 2nd parameter means remove one item only
      }
      await updateDoc(docSnap.ref, {
        favorites: data.favorites,
      });

      const userData: User = {
        pfp: data.pfp,
        email: data.email,
        displayName: data.displayName,
        id: data.id,
        isAdmin: data.isAdmin,
        phoneNumber: data.phoneNumber,
        favorites: data.favorites,
        darkMode: data.darkMode,
        language: data.language,
      };
      dispatch({
        type: SET_USER,
        payload: userData,
      });
      dispatch(setFavoritedPropertyData(data.favorites, () => {}));
    } catch (error: any) {
      onError(error);
      dispatch({
        type: SET_ERROR,
        payload: error.message,
      });
    }
  };
};
export const editDarkModeSavedValue = (
  uid: string,
  darkMode: boolean,
  onError: (error: any) => void
): ThunkAction<void, RootState, null, AuthAction> => {
  return async (dispatch) => {
    try {
      const docSnap = await getDoc(doc(FIRESTORE_DB, "users", uid));
      const data = docSnap.data() as User;

      await updateDoc(docSnap.ref, {
        darkMode: darkMode,
      });

      const userData: User = {
        pfp: data.pfp,
        email: data.email,
        displayName: data.displayName,
        id: data.id,
        isAdmin: data.isAdmin,
        phoneNumber: data.phoneNumber,
        favorites: data.favorites,
        darkMode: darkMode,
        language: data.language,
      };
      dispatch({
        type: SET_USER,
        payload: userData,
      });
    } catch (error: any) {
      onError(error);
      dispatch({
        type: SET_ERROR,
        payload: error.message,
      });
    }
  };
};

export const editLanguageSavedValue = (
  uid: string,
  languageCode: string,
  onError: (error: any) => void
): ThunkAction<void, RootState, null, AuthAction> => {
  return async (dispatch) => {
    try {
      const docSnap = await getDoc(doc(FIRESTORE_DB, "users", uid));
      const data = docSnap.data() as User;

      await updateDoc(docSnap.ref, {
        language: languageCode,
      });

      const userData: User = {
        pfp: data.pfp,
        email: data.email,
        displayName: data.displayName,
        id: data.id,
        isAdmin: data.isAdmin,
        phoneNumber: data.phoneNumber,
        favorites: data.favorites,
        darkMode: data.darkMode,
        language: languageCode,
      };
      dispatch({
        type: SET_USER,
        payload: userData,
      });
    } catch (error: any) {
      onError(error);
      dispatch({
        type: SET_ERROR,
        payload: error.message,
      });
    }
  };
};

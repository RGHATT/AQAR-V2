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
import { doc, getDoc, serverTimestamp, setDoc } from "firebase/firestore";
import { AuthError, AuthSessionResult, TokenResponse } from "expo-auth-session";
/*
import {
  GoogleSignin,
  GoogleSigninButton,
  statusCodes,
} from "@react-native-google-signin/google-signin";
*/

export const signup = (
  data: SignUpData,
  onError: () => void
): ThunkAction<void, RootState, null, AuthAction> => {
  return async (dispatch) => {
    try {
      const res = await createUserWithEmailAndPassword(
        FIREBASE_AUTH,
        data.email,
        data.password
      );
      if (res.user) {
        const userData: User = {
          pfp: "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png",
          email: data.email,
          displayName: data.displayName,
          id: res.user.uid,
          isAdmin: false,
          phoneNumber: data.phoneNumber,
          favorites: [],
          darkMode: false,
          language: "en",
        };
        await setDoc(doc(FIRESTORE_DB, "users", userData.id), userData);
        dispatch({
          type: SET_USER,
          payload: userData,
        });
      }
    } catch (error: any) {
      onError();
      dispatch({
        type: SET_ERROR,
        payload: error.message,
      });
    }
  };
};

export const signIn = (
  data: SignInData,
  onSuccess: () => void,
  onError: () => void
): ThunkAction<void, RootState, null, AuthAction> => {
  return async (dispatch) => {
    try {
      const res = await signInWithEmailAndPassword(
        FIREBASE_AUTH,
        data.email,
        data.password
      );
      if (res.user) {
        const docSnap = await getDoc(doc(FIRESTORE_DB, "users", res.user.uid));
        if (docSnap.exists()) {
          const docData = docSnap.data() as User;
          const userData: User = {
            pfp: docData.pfp,
            email: docData.email,
            displayName: docData.displayName,
            id: res.user.uid,
            isAdmin: docData.isAdmin,
            phoneNumber: docData.phoneNumber,
            favorites: docData.favorites,
            darkMode: docData.darkMode,
            language: docData.language,
          };
          dispatch({
            type: SET_USER,
            payload: userData,
          });
          onSuccess();
        } else {
          console.error("User document is not found!");
        }
      }
    } catch (error: any) {
      onError();
      dispatch({
        type: SET_ERROR,
        payload: error.message,
      });
    }
  };
};

export const googleSignIn = (
  idToken: string | null,
  onSuccess: () => void,

  onError: (error: any) => void
): ThunkAction<void, RootState, null, AuthAction> => {
  return async (dispatch) => {
    try {
      const credential = GoogleAuthProvider.credential(idToken);

      const res = await signInWithCredential(FIREBASE_AUTH, credential);

      const docSnap = await getDoc(doc(FIRESTORE_DB, "users", res.user.uid));
      if (docSnap.exists()) {
        console.log("Document data:", docSnap.data());

        const docData = docSnap.data() as User;
        const userData: User = {
          pfp: docData.pfp,

          email: docData.email,
          displayName: docData.displayName,
          id: res.user.uid,
          isAdmin: docData.isAdmin,
          phoneNumber: docData.phoneNumber,
          favorites: docData.favorites,
          language: docData.language,
          darkMode: docData.darkMode,
        };
        dispatch({
          type: SET_USER,
          payload: userData,
        });
        onSuccess();
      } else {
        const userData: User = {
          pfp: res.user.photoURL!,
          email: res.user.email!,
          displayName: res.user.displayName!,
          id: res.user.uid,
          isAdmin: false,
          phoneNumber: res.user.phoneNumber!,
          favorites: [],
          darkMode: false,
          language: "en",
        };
        await setDoc(doc(FIRESTORE_DB, "users", userData.id), userData);
        dispatch({
          type: SET_USER,
          payload: userData,
        });
        onSuccess();
      }
    } catch (error: any) {
      onError(error);
      dispatch({
        type: SET_ERROR,
        payload: error.message,
      });
    }
  };
};

export const logout = (): ThunkAction<void, RootState, null, AuthAction> => {
  return async (dispatch) => {
    try {
      await signOut(FIREBASE_AUTH);
      dispatch({
        type: SIGN_OUT,
      });
    } catch (error: any) {
      dispatch({
        type: SET_ERROR,
        payload: error.message,
      });
    }
  };
};
//Google SignIN

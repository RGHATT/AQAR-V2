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

export async function getUserProfile(uid: string) {
  const docSnap = await getDoc(doc(FIRESTORE_DB, "users", uid));
  return docSnap.data() as User;
}

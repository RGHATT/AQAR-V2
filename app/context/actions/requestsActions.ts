import { ref, uploadBytesResumable, getDownloadURL } from "firebase/storage";
import {
  collection,
  addDoc,
  doc,
  documentId,
  getDoc,
  getDocs,
  query,
  setDoc,
  where,
  updateDoc,
} from "firebase/firestore";
import { FIREBASE_STORAGE, FIRESTORE_DB } from "../../firebase/config";
import {
  FiltersData,
  PropertyAction,
  PropertyData,
  RequestsAction,
  SET_ALLPROPERTIES,
  SET_ERROR,
  SET_FAVORITES,
  SET_MYREQUESTS,
  User,
} from "../types";
import { ThunkAction } from "redux-thunk";
import { RootState } from "../reducers";
import { useSelector } from "react-redux";

export const getAllUserRequests = (
  uid: string,
  onError: (error: any) => void
): ThunkAction<void, RootState, null, RequestsAction> => {
  return async (dispatch) => {
    try {
      const q = query(
        collection(FIRESTORE_DB, "requests"),
        where("ownerID", "==", uid)
      );

      const docSnap = await getDocs(q);
      let requestsData: FiltersData[] = [];
      docSnap.forEach((doc) => {
        console.log('property id request:', doc.id, doc.data());
        requestsData.push({
          ...doc.data(), 
          id: doc.id,
        } as FiltersData);
      });

      dispatch({
        type: SET_MYREQUESTS,
        payload: requestsData,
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

export const addRequestToAdmin = (
  data: FiltersData,
  uid: string,
  onError: (error: any) => void
): ThunkAction<void, RootState, null, RequestsAction> => {
  return async (dispatch) => {
    try {
      data.ownerID = uid;

      await addDoc(collection(FIRESTORE_DB, "requests"), data);

      const q = query(
        collection(FIRESTORE_DB, "requests"),
        where("ownerID", "==", uid)
      );

      const docSnap = await getDocs(q);
      let requestsData: FiltersData[] = [];

      docSnap.forEach((doc) => {
        // doc.data() is never undefined for query doc snapshots
        requestsData.push({ ...(doc.data() as FiltersData) });
      });
      // requestsData.push(data);
      dispatch({
        type: SET_MYREQUESTS,
        payload: requestsData,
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

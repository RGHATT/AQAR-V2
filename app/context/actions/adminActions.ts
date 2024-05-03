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
    AdminAction,
  PropertyAction,
  PropertyData,
  SET_ADMINALLPROPERTIES,
  SET_ALLPROPERTIES,
  SET_ERROR,
  SET_FAVORITES,
  User,
} from "../types";
import { ThunkAction } from "redux-thunk";
import { RootState } from "../reducers";

export async function adminApproveAd(id: string) {
  const docSnap = await getDoc(doc(FIRESTORE_DB, "properties", id));
  const data = docSnap.data() as PropertyData;
  await updateDoc(docSnap.ref, {
    approved: true,
    pending: false,
  });
  return data;
}
export async function adminDeclineAd(id: string) {
  const docSnap = await getDoc(doc(FIRESTORE_DB, "properties", id));
  const data = docSnap.data() as PropertyData;
  await updateDoc(docSnap.ref, {
    approved: false,
    pending: false,
  });
  return data;
}




export const adminGetAllPropertyData = (
  onError: (error: any) => void
): ThunkAction<void, RootState, null, AdminAction> => {
  return async (dispatch) => {
    try {
      const docSnap = await getDocs( collection(FIRESTORE_DB, "properties"));
      let propertiesData: PropertyData[] = [];
      docSnap.forEach((doc) => {
        // doc.data() is never undefined for query doc snapshots
        propertiesData.push({ ...(doc.data() as PropertyData), id: doc.id });
      });

      dispatch({
        type: SET_ADMINALLPROPERTIES,
        payload: propertiesData,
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

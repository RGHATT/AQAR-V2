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
  PropertyAction,
  PropertyData,
  SET_ALLPROPERTIES,
  SET_ERROR,
  SET_FAVORITES,
  User,
} from "../types";
import { ThunkAction } from "redux-thunk";
import { RootState } from "../reducers";

export const getBlobFromUri = async (uri: string) => {
  const blob: Blob = await new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.onload = function () {
      resolve(xhr.response);
    };
    xhr.onerror = function (e) {
      reject(new TypeError("Network request failed"));
    };
    xhr.responseType = "blob";
    xhr.open("GET", uri, true);
    xhr.send(null);
  });

  return blob;
};

export const uploadImageBlob = async (fileBlob: Blob) => {
  return new Promise<string>((resolve, reject) => {
    const imgName = "img-" + new Date().getTime();

    const storageRef = ref(FIREBASE_STORAGE, `images/${imgName}.jpg`);

    // Create file metadata including the content type
    const metadata = {
      contentType: "image/jpeg",
    };

    const uploadTask = uploadBytesResumable(storageRef, fileBlob, metadata);

    // Register completion observer
    uploadTask.on(
      "state_changed",
      (snapshot) => {
        // Handle state change events
      },
      (error) => {
        // Handle unsuccessful uploads
        reject(error);
      },
      async () => {
        // Handle successful uploads on complete
        try {
          const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
          resolve(downloadURL);
        } catch (error) {
          reject(error);
        }
      }
    );
  });
};

export async function addPropertyData(data: PropertyData) {
  const { images, ...restData } = data; // Destructure 'images' and rest of the properties

  let imagesUrls: string[] = [];
  for (const image of data.images) {
    const blob = await getBlobFromUri(image);
    const downloadURL = await uploadImageBlob(blob);
    imagesUrls.push(downloadURL);
  }
  const propertyData: PropertyData = {
    images: imagesUrls,
    ...restData,
  };
  const { id, ...propertyDataWithoutId } = propertyData;

  const docRef = await addDoc(
    collection(FIRESTORE_DB, "properties"),
    propertyDataWithoutId
  );

  await updateDoc(docRef, {
    id: docRef.id,
  });
}

export const getAllApprovedPropertyData = (
  onError: (error: any) => void
): ThunkAction<void, RootState, null, PropertyAction> => {
  return async (dispatch) => {
    try {
      const q = query(
        collection(FIRESTORE_DB, "properties"),
        where("approved", "==", true)
      );

      const docSnap = await getDocs(q);
      let propertiesData: PropertyData[] = [];
      docSnap.forEach((doc) => {
        // doc.data() is never undefined for query doc snapshots
        propertiesData.push({ ...(doc.data() as PropertyData), id: doc.id });
      });

      dispatch({
        type: SET_ALLPROPERTIES,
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

export const setFavoritedPropertyData = (
  favoritedIDs: string[],
  onError: (error: any) => void
): ThunkAction<void, RootState, null, PropertyAction> => {
  return async (dispatch) => {
    try {
      const data = await getPropertiesFromIDs(favoritedIDs);
      dispatch({
        type: SET_FAVORITES,
        payload: data,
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

export async function getPropertiesFromIDs(IDs: string[]) {
  if (IDs.length < 1) return [];
  const q = query(
    collection(FIRESTORE_DB, "properties"),
    where(documentId(), "in", IDs)
  );

  const propertiesDocsSnap = await getDocs(q);

  const data: PropertyData[] = [];
  propertiesDocsSnap.forEach((doc) => {
    // doc.data() is never undefined for query doc snapshots
    data.push({ ...(doc.data() as PropertyData), id: doc.id });
  });
  return data;
}

export async function getOwnerProperties(uid: string) {
  const q = query(
    collection(FIRESTORE_DB, "properties"),
    where("ownerID", "==", uid)
  );

  const propertiesDocsSnap = await getDocs(q);

  const data: PropertyData[] = [];
  propertiesDocsSnap.forEach((doc) => {
    // doc.data() is never undefined for query doc snapshots
    data.push({ ...(doc.data() as PropertyData), id: doc.id });
  });
  return data;
}

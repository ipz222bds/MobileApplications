import { initializeApp } from "firebase/app";
import { initializeAuth, getReactNativePersistence } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import AsyncStorage from "@react-native-async-storage/async-storage";

const firebaseConfig = {
  apiKey: "AIzaSyBgF_9YogwnlSt9bteS1cHzMBFxUoHV_SA",
  authDomain: "mobilelab6-e9d00.firebaseapp.com",
  projectId: "mobilelab6-e9d00",
  storageBucket: "mobilelab6-e9d00.firebasestorage.app",
  messagingSenderId: "449255774475",
  appId: "1:449255774475:web:7b7e51b6773f2a9f292a0e",
  measurementId: "G-JYTD87WZTV",
};

const app = initializeApp(firebaseConfig);

export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});
export const db = getFirestore(app);
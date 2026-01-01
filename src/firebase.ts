import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyDFX_pDS5Tvq_htCSiAsum2-8Zqad-iH3s",
  authDomain: "amritaam-aec6e.firebaseapp.com",
  projectId: "amritaam-aec6e",
  storageBucket: "amritaam-aec6e.firebasestorage.app",
  messagingSenderId: "443353414204",
  appId: "1:443353414204:web:f6977328b89066719aa139",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

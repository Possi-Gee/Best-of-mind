
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  "apiKey": "AIzaSyDQzQ3Ga4imesNJF3XxblvGzxlAbr3q7gU",
  "authDomain": "best-of-mind-4fxcc.firebaseapp.com",
  "projectId": "best-of-mind-4fxcc",
  "storageBucket": "best-of-mind-4fxcc.appspot.com",
  "messagingSenderId": "1055615947567",
  "appId": "1:1055615947567:web:4b503fc1cc22538e1c07da"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

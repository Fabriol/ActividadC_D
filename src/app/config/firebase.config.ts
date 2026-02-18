// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
export const firebaseConfig = {
    apiKey: "AIzaSyBfuCh4oBccmmQKqKjUOYUJSDsd80ovE78",
    authDomain: "appnuevo3-e1545.firebaseapp.com",
    databaseURL: "https://appnuevo3-e1545-default-rtdb.firebaseio.com",
    projectId: "appnuevo3-e1545",
    storageBucket: "appnuevo3-e1545.firebasestorage.app",
    messagingSenderId: "186722816972",
    appId: "1:186722816972:web:3dc4fa86afc55d4c238369",
    measurementId: "G-STKXQQXS3Z"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
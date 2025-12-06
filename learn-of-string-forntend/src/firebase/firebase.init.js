// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyCQ3o3hZMJUmD55BCaEsaQbSDXekLFv6d0",
    authDomain: "learner-of-string.firebaseapp.com",
    projectId: "learner-of-string",
    storageBucket: "learner-of-string.firebasestorage.app",
    messagingSenderId: "77245399496",
    appId: "1:77245399496:web:8223239fbdf35f2568c0fd",
    measurementId: "G-4QXN0Y1TNF",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);
export default app;

import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBy_8gZblAH68DTC98ZA4prlkdN4GYFMGQ",
  authDomain: "studenthub-5e8ee.firebaseapp.com",
  projectId: "studenthub-5e8ee",
  storageBucket: "studenthub-5e8ee.firebasestorage.app",
  messagingSenderId: "1060694960427",
  appId: "1:1060694960427:web:3da2f63170d6e581cc3d6e"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
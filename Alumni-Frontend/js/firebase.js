// firebase.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getFirestore }  from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import { getAuth }       from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyCfinq22iXuhJPc4bT6PN5dJTlU7StaxEk",
  authDomain: "management-alumni.firebaseapp.com",
  projectId: "management-alumni",
  storageBucket: "management-alumni.firebasestorage.app",
  messagingSenderId: "156084604761",
  appId: "1:156084604761:web:4d09fbf289c42f028e0648",
  measurementId: "G-R4D88GCKSV"
};

const app  = initializeApp(firebaseConfig);
const db   = getFirestore(app);
const auth = getAuth(app);

export { app, db, auth };
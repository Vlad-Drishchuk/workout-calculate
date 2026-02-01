import { initializeApp } from
"https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";

import { getAuth } from
"https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

import { getFirestore } from
"https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDkDpjfg5bz1zG6xyWv33eukG2TCK6gdWQ",
  authDomain: "workout-calculate.firebaseapp.com",
  databaseURL: "https://workout-calculate-default-rtdb.firebaseio.com",
  projectId: "workout-calculate",
  storageBucket: "workout-calculate.firebasestorage.app",
  messagingSenderId: "109404043611",
  appId: "1:109404043611:web:a75485024befe6bbf6c27e"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

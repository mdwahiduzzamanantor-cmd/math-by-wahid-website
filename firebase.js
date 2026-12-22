import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";

import { getAuth } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyB6-vreB8ULE9BPJ5kTQWxZy_bvy1UxI6A",
    authDomain: "math-by-wahid.firebaseapp.com",
    projectId: "math-by-wahid",
    storageBucket: "math-by-wahid.firebasestorage.app",
    messagingSenderId: "613341259758",
    appId: "1:613341259758:web:da574109a4449873a410ff",
    measurementId: "G-W3MVTJRRLK"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
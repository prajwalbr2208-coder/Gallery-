// ======================================
// FIREBASE IMPORTS
// ======================================

import { initializeApp } from "https://www.gstatic.com/firebasejs/12.15.0/firebase-app.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/12.15.0/firebase-firestore.js";

import { getAuth } from "https://www.gstatic.com/firebasejs/12.15.0/firebase-auth.js";

// ======================================
// FIREBASE CONFIG
// ======================================

const firebaseConfig = {

    apiKey: "AIzaSyBH5fPYiYAexPKrgt3Az_dICtI8fB0TpOo",

    authDomain: "photo-gallery-569b8.firebaseapp.com",

    projectId: "photo-gallery-569b8",

    messagingSenderId: "193480790037",

    appId: "1:193480790037:web:78a6da8009d6ab76ba3e1c"

};

// ======================================
// INITIALIZE FIREBASE
// ======================================

const app = initializeApp(firebaseConfig);

// ======================================
// FIRESTORE
// ======================================

const db = getFirestore(app);

// ======================================
// AUTHENTICATION
// ======================================

const auth = getAuth(app);

// ======================================
// EXPORT
// ======================================

export {

    app,

    db,

    auth

};
// ======================================
// FIREBASE IMPORTS
// ======================================

import { db } from "./firebase.js";

import {
    collection,
    query,
    where,
    getDocs
} from "https://www.gstatic.com/firebasejs/12.15.0/firebase-firestore.js";

// ======================================
// LOGIN FORM
// ======================================

const loginForm = document.getElementById("adminLoginForm");

loginForm.addEventListener("submit", function (e) {

    e.preventDefault();

    loginAdmin();

});

// ======================================
// ADMIN LOGIN
// ======================================

async function loginAdmin() {

    const username = document
        .getElementById("username")
        .value
        .trim();

    const password = document
        .getElementById("password")
        .value
        .trim();

    if (username === "Prajju" && password === "2280") {

        localStorage.setItem("adminLoggedIn", "true");

        window.location.href = "admin-dashboard.html";

    } else {

        alert("Invalid Username or Password.");

    }

}

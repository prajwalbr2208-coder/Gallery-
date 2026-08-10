// ======================================
// FIREBASE IMPORTS
// ======================================

import { db } from "./firebase.js";

import {

    collection,

    getDocs,

    query,

    orderBy

} from "https://www.gstatic.com/firebasejs/12.15.0/firebase-firestore.js";

// ======================================
// CHECK LOGIN
// ======================================

checkAdminLogin();

// ======================================
// LOAD GALLERY
// ======================================

loadGallery();

// ======================================
// LOAD PHOTOS
// ======================================

async function loadGallery() {

    const gallery = document.getElementById("gallery");

    const photoCount = document.getElementById("photoCount");

    const emptyState = document.getElementById("emptyState");

    gallery.innerHTML = "";

    const q = query(

        collection(db, "photos"),

        orderBy("createdAt", "desc")

    );

    const snapshot = await getDocs(q);

    photoCount.textContent = snapshot.size;

    if (snapshot.empty) {

        emptyState.style.display = "block";

        return;

    }

    emptyState.style.display = "none";

    snapshot.forEach(doc => {

        const photo = doc.data();

        gallery.innerHTML += `

<div class="photo-card">

<img src="${photo.image}" alt="Photo">

<div class="photo-content">

<span class="category">

${photo.category}

</span>

<h3>${photo.title}</h3>

<p>${photo.description}</p>

</div>

</div>

`;

    });

}

// ======================================
// CHECK LOGIN
// ======================================

function checkAdminLogin() {

    if (localStorage.getItem("adminLoggedIn") !== "true") {

        window.location.href = "admin-login.html";

    }

}
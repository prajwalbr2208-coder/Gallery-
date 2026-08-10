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
// START
// ======================================

checkAdminLogin();
loadDashboard();

// ======================================
// LOAD DASHBOARD
// ======================================

async function loadDashboard() {

    try {

        const q = query(
            collection(db, "photos"),
            orderBy("createdAt", "desc")
        );

        const snapshot = await getDocs(q);

        const photos = [];

        snapshot.forEach(doc => {

            photos.push({

                firebaseId: doc.id,

                ...doc.data()

            });

        });

        loadTotalPhotos(photos);

        loadTodayUploads(photos);

        loadTotalViews(photos);

    }

    catch (error) {

        console.error("Dashboard Error:", error);

    }

}

// ======================================
// TOTAL PHOTOS
// ======================================

function loadTotalPhotos(photos) {

    const totalPhotos =
        document.getElementById("totalPhotos");

    if (totalPhotos) {

        totalPhotos.textContent = photos.length;

    }

}

// ======================================
// TODAY UPLOADS
// ======================================

function loadTodayUploads(photos) {

    const todayUploads =
        document.getElementById("todayUploads");

    if (!todayUploads) return;

    const today =
        new Date().toLocaleDateString();

    let count = 0;

    photos.forEach(photo => {

        if (photo.uploadDate === today) {

            count++;

        }

    });

    todayUploads.textContent = count;

}

// ======================================
// TOTAL VIEWS
// ======================================

function loadTotalViews(photos) {

    const totalViews =
        document.getElementById("totalViews");

    if (!totalViews) return;

    let total = 0;

    photos.forEach(photo => {

        total += Number(photo.views || 0);

    });

    totalViews.textContent = total;

}

// ======================================
// CHECK ADMIN LOGIN
// ======================================

function checkAdminLogin() {

    const loggedIn = localStorage.getItem("adminLoggedIn");

    if (loggedIn !== "true") {

        alert("Please login first.");

        window.location.href = "admin-login.html";

    }

}

// ======================================
// LOGOUT
// ======================================

const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {

    logoutBtn.addEventListener("click", function (e) {

        e.preventDefault();

        const confirmLogout = confirm(
            "Are you sure you want to logout?"
        );

        if (!confirmLogout) return;

        localStorage.removeItem("adminLoggedIn");

        window.location.href = "admin-login.html";

    });

}

// ======================================
// ADMIN PROFILE
// ======================================

const profileInput = document.getElementById("profileInput");
const profileImage = document.getElementById("profileImage");

if (profileInput && profileImage) {

    const savedImage =
        localStorage.getItem("adminProfile");

    if (savedImage) {

        profileImage.src = savedImage;

    }

    profileInput.addEventListener("change", function () {

        const file = this.files[0];

        if (!file) return;

        if (!file.type.startsWith("image/")) {

            alert("Please select an image.");

            return;

        }

        const reader = new FileReader();

        reader.onload = function (e) {

            profileImage.src = e.target.result;

            localStorage.setItem(
                "adminProfile",
                e.target.result
            );

            alert("Profile updated successfully.");

        };

        reader.readAsDataURL(file);

    });

}

// ======================================
// PROFILE VIEWER
// ======================================

const profileViewer =
    document.getElementById("profileViewer");

const viewerProfileImage =
    document.getElementById("viewerProfileImage");

const closeProfileViewer =
    document.getElementById("closeProfileViewer");

let holdTimer;

// Desktop Hold

if (profileImage) {

    profileImage.addEventListener("mousedown", function () {

        holdTimer = setTimeout(function () {

            viewerProfileImage.src = profileImage.src;

            profileViewer.style.display = "flex";

        }, 700);

    });

    profileImage.addEventListener("mouseup", function () {

        clearTimeout(holdTimer);

    });

    profileImage.addEventListener("mouseleave", function () {

        clearTimeout(holdTimer);

    });

    // Mobile Hold

    profileImage.addEventListener("touchstart", function () {

        holdTimer = setTimeout(function () {

            viewerProfileImage.src = profileImage.src;

            profileViewer.style.display = "flex";

        }, 700);

    });

    profileImage.addEventListener("touchend", function () {

        clearTimeout(holdTimer);

    });

}

if (closeProfileViewer) {

    closeProfileViewer.onclick = function () {

        profileViewer.style.display = "none";

    };

}

if (profileViewer) {

    profileViewer.onclick = function (e) {

        if (e.target === profileViewer) {

            profileViewer.style.display = "none";

        }

    };

}

// ======================================
// AUTO REFRESH
// ======================================

window.addEventListener("focus", function () {

    loadDashboard();

});

document.addEventListener("visibilitychange", function () {

    if (!document.hidden) {

        loadDashboard();

    }

});

window.addEventListener("load", function () {

    loadDashboard();

});
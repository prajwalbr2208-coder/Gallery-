// ======================================
// FIREBASE IMPORTS
// ======================================

import { db } from "./firebase.js";

import {
    collection,
    getDocs,
    query,
    orderBy,
    limit
} from "https://www.gstatic.com/firebasejs/12.15.0/firebase-firestore.js";

// ======================================
// CHECK LOGIN
// ======================================

checkLogin();

// ======================================
// LOAD DATA
// ======================================

loadUser();

loadStatistics();

loadLatestPhotos();

// ======================================
// SHOW USER MOBILE
// ======================================

function loadUser() {

    const mobile = localStorage.getItem("userMobile");

    document.getElementById("userMobile").textContent =
        mobile || "Guest User";

}

// ======================================
// CHECK LOGIN
// ======================================

function checkLogin() {

    if (localStorage.getItem("userLoggedIn") !== "true") {

        window.location.href = "user-login.html";

    }

}

// ======================================
// LOAD STATISTICS
// ======================================

async function loadStatistics() {

    const snapshot = await getDocs(
        collection(db, "photos")
    );

    document.getElementById("totalPhotos").textContent =
        snapshot.size;

    document.getElementById("favoriteCount").textContent =
        localStorage.getItem("favoriteCount") || 0;

}

// ======================================
// LOGOUT
// ======================================

document.getElementById("logoutBtn").addEventListener("click", function (e) {

    e.preventDefault();

    if (confirm("Logout?")) {

        localStorage.removeItem("userLoggedIn");

        localStorage.removeItem("userMobile");

        window.location.href = "user-login.html";

    }

});

// ======================================
// LOAD LATEST PHOTOS
// ======================================

async function loadLatestPhotos() {

    const latestPhotos = document.getElementById("latestPhotos");

    latestPhotos.innerHTML = "";

    try {

        const q = query(
            collection(db, "photos"),
            orderBy("createdAt", "desc"),
            limit(6)
        );

        const snapshot = await getDocs(q);

        if (snapshot.empty) {

            latestPhotos.innerHTML = `

            <div class="empty">

                <i class="fa-solid fa-images"></i>

                <h3>No Photos Found</h3>

                <p>Admin hasn't uploaded any photos yet.</p>

            </div>

            `;

            return;

        }

        snapshot.forEach(doc => {

            const photo = doc.data();

            latestPhotos.innerHTML += `

            <div class="photo-card">

                <img src="${photo.image}" alt="${photo.title}">

                <div class="photo-info">

                    <span class="photo-category">

                        ${photo.category}

                    </span>

                    <h4>${photo.title}</h4>

                    <p style="font-size:13px;color:#64748b;margin-top:8px;">

                        ${photo.description || ""}

                    </p>

                    <div class="photo-footer">

                        <span>

                            👁 ${photo.views || 0}

                        </span>

                        <button onclick="viewPhoto('${photo.image}')">

                            <i class="fa-solid fa-eye"></i>

                        </button>

                    </div>

                </div>

            </div>

            `;

        });

    }

    catch (error) {

        console.error(error);

    }

}

// ======================================
// VIEW PHOTO
// ======================================

window.viewPhoto = function(image) {

    window.open(image, "_blank");

};

// ======================================
// SEARCH
// ======================================

document.getElementById("searchInput")
.addEventListener("keyup", function () {

    const value = this.value.toLowerCase();

    const cards = document.querySelectorAll(".photo-card");

    cards.forEach(card => {

        const text = card.innerText.toLowerCase();

        if (text.includes(value)) {

            card.style.display = "block";

        } else {

            card.style.display = "none";

        }

    });

});

// ======================================
// CATEGORY FILTER
// ======================================

const categoryButtons =
document.querySelectorAll(".category-btn");

categoryButtons.forEach(btn => {

    btn.addEventListener("click", function () {

        const category =
        this.textContent.replace(/^[^\w]+/, "").trim().toLowerCase();

        const cards =
        document.querySelectorAll(".photo-card");

        cards.forEach(card => {

            const cardCategory =
            card.querySelector(".photo-category")
            .textContent
            .trim()
            .toLowerCase();

            if (category === "other" || cardCategory === category) {

                card.style.display = "block";

            } else {

                card.style.display = "none";

            }

        });

    });

});
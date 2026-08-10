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
// ELEMENTS
// ======================================

const gallery = document.getElementById("gallery");
const photoCount = document.getElementById("photoCount");
const emptyState = document.getElementById("emptyState");

const searchInput = document.getElementById("searchInput");

const viewer = document.getElementById("viewer");
const viewerImage = document.getElementById("viewerImage");
const viewerTitle = document.getElementById("viewerTitle");
const viewerDescription = document.getElementById("viewerDescription");
const closeViewer = document.getElementById("closeViewer");

let allPhotos = [];

// ======================================
// LOAD PHOTOS
// ======================================

loadPhotos();

async function loadPhotos() {

    gallery.innerHTML = "";

    try {

        const q = query(
            collection(db, "photos"),
            orderBy("createdAt", "desc")
        );

        const snapshot = await getDocs(q);

        allPhotos = [];

        snapshot.forEach(doc => {

            allPhotos.push({

                firebaseId: doc.id,

                ...doc.data()

            });

        });

        photoCount.textContent = allPhotos.length + " Photos";

        if (allPhotos.length === 0) {

            emptyState.style.display = "block";

            gallery.innerHTML = "";

            return;

        }

        emptyState.style.display = "none";

        displayPhotos(allPhotos);

    }

    catch (error) {

        console.error("Error loading photos:", error);

    }

}

// ======================================
// DISPLAY PHOTOS
// ======================================

function displayPhotos(photos) {

    gallery.innerHTML = "";

    photos.forEach(photo => {

        gallery.innerHTML += `

<div class="photo-card">

    <img
        src="${photo.image}"
        alt="${photo.title}"
        onclick="openViewer(
            '${photo.image}',
            \`${photo.title}\`,
            \`${photo.description || ""}\`
        )">

    <div class="photo-info">

        <span class="photo-category">

            ${photo.category || "Other"}

        </span>

        <h3>${photo.title}</h3>

        <p>${photo.description || ""}</p>

        <div style="display:flex;justify-content:space-between;align-items:center;margin-top:15px;">

            <button
                onclick="toggleFavorite('${photo.firebaseId}')"
                style="border:none;background:none;font-size:24px;cursor:pointer;">

                ${isFavorite(photo.firebaseId) ? "❤️" : "🤍"}

            </button>

            <button
                onclick="openViewer(
                    '${photo.image}',
                    \`${photo.title}\`,
                    \`${photo.description || ""}\`
                )"
                style="background:#2563eb;color:#fff;border:none;padding:10px 16px;border-radius:10px;cursor:pointer;">

                <i class="fa-solid fa-eye"></i> View

            </button>

        </div>

    </div>

</div>

`;

    });

}

// ======================================
// SEARCH
// ======================================

searchInput.addEventListener("input", function () {

    const value = this.value.toLowerCase();

    const filtered = allPhotos.filter(photo =>

        (photo.title || "").toLowerCase().includes(value) ||

        (photo.category || "").toLowerCase().includes(value) ||

        (photo.description || "").toLowerCase().includes(value)

    );

    displayPhotos(filtered);

});

// ======================================
// CATEGORY FILTER
// ======================================

const buttons = document.querySelectorAll(".category-btn");

buttons.forEach(btn => {

    btn.addEventListener("click", function () {

        buttons.forEach(b => b.classList.remove("active"));

        this.classList.add("active");

        const category = this.dataset.category;

        if (category === "all") {

            displayPhotos(allPhotos);

            return;

        }

        const filtered = allPhotos.filter(photo =>
            (photo.category || "") === category
        );

        displayPhotos(filtered);

    });

});

// ======================================
// IMAGE VIEWER
// ======================================

window.openViewer = function(image, title, description) {

    viewer.style.display = "flex";

    viewerImage.src = image;

    viewerTitle.textContent = title;

    viewerDescription.textContent = description || "";

}

// ======================================
// FAVORITES
// ======================================

window.toggleFavorite = function(firebaseId) {

    const photo = allPhotos.find(item => item.firebaseId === firebaseId);

    if (!photo) return;

    let favorites = JSON.parse(localStorage.getItem("favoritePhotos")) || [];

    const index = favorites.findIndex(item => item.firebaseId === firebaseId);

    if (index !== -1) {

        favorites.splice(index, 1);

    } else {

        favorites.push(photo);

    }

    localStorage.setItem(
        "favoritePhotos",
        JSON.stringify(favorites)
    );

    displayPhotos(allPhotos);

}

window.isFavorite = function(firebaseId) {

    const favorites =
        JSON.parse(localStorage.getItem("favoritePhotos")) || [];

    return favorites.some(photo => photo.firebaseId === firebaseId);

}

// ======================================
// CLOSE VIEWER
// ======================================

closeViewer.onclick = function () {

    viewer.style.display = "none";

}

viewer.onclick = function (e) {

    if (e.target === viewer) {

        viewer.style.display = "none";

    }

}
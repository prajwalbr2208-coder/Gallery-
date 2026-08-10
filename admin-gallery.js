// ======================================
// FIREBASE IMPORTS
// ======================================

import { db } from "./firebase.js";

import {
    collection,
    getDocs,
    query,
    orderBy,
    deleteDoc,
    doc,
    updateDoc
} from "https://www.gstatic.com/firebasejs/12.15.0/firebase-firestore.js";

// ======================================
// ELEMENTS
// ======================================

const gallery = document.getElementById("gallery");
const photoCount = document.getElementById("photoCount");
const emptyState = document.getElementById("emptyState");
const loading = document.getElementById("loading");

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

    loading.style.display = "flex";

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

        loading.style.display = "none";

        if (allPhotos.length === 0) {

            emptyState.style.display = "block";

            gallery.innerHTML = "";

            return;

        }

        emptyState.style.display = "none";

        displayPhotos(allPhotos);

    }

    catch (error) {

        loading.style.display = "none";

        console.error(error);

        alert("Failed to load photos.");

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
        alt="${photo.title}">

    <div class="photo-info">

        <span class="photo-category">

            ${photo.category || "Other"}

        </span>

        <h3>${photo.title}</h3>

        <p>${photo.description || ""}</p>

        <div class="photo-meta">

            <span>

                👁 ${photo.views || 0} Views

            </span>

            <span>

                📅 ${photo.uploadDate || ""}

            </span>

        </div>

        <div class="photo-actions">

            <button
                class="action-btn view-btn"
                onclick="openViewer(
                '${photo.image}',
                \`${photo.title}\`,
                \`${photo.description || ""}\`
                )">

                <i class="fa-solid fa-eye"></i>

                View

            </button>

            <button
                class="action-btn edit-btn"
                onclick="editPhoto('${photo.firebaseId}')">

                <i class="fa-solid fa-pen"></i>

                Edit

            </button>

            <button
                class="action-btn delete-btn"
                onclick="deletePhoto('${photo.firebaseId}')">

                <i class="fa-solid fa-trash"></i>

                Delete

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

const searchInput = document.getElementById("searchInput");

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

const categoryButtons = document.querySelectorAll(".category-btn");

categoryButtons.forEach(button => {

    button.addEventListener("click", function () {

        categoryButtons.forEach(btn =>

            btn.classList.remove("active")

        );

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

window.openViewer = function (

    image,

    title,

    description

) {

    viewer.style.display = "flex";

    viewerImage.src = image;

    viewerTitle.textContent = title;

    viewerDescription.textContent = description || "";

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

// ======================================
// DELETE PHOTO
// ======================================

window.deletePhoto = async function(firebaseId) {

    const confirmDelete = confirm(
        "Delete this photo permanently?"
    );

    if (!confirmDelete) {

        return;

    }

    try {

        loading.style.display = "flex";

        await deleteDoc(
            doc(db, "photos", firebaseId)
        );

        loading.style.display = "none";

        alert("Photo deleted successfully.");

        loadPhotos();

    }

    catch(error){

        loading.style.display = "none";

        console.error(error);

        alert("Failed to delete photo.");

    }

}

// ======================================
// EDIT PHOTO
// ======================================

window.editPhoto = async function(firebaseId) {

    const photo = allPhotos.find(item => item.firebaseId === firebaseId);

    if (!photo) return;

    const title = prompt("Photo Title", photo.title);

    if (title === null) return;

    const category = prompt("Category", photo.category);

    if (category === null) return;

    const description = prompt(
        "Description",
        photo.description || ""
    );

    if (description === null) return;

    try {

        loading.style.display = "flex";

        await updateDoc(

            doc(db, "photos", firebaseId),

            {

                title: title.trim(),

                category: category.trim(),

                description: description.trim()

            }

        );

        loading.style.display = "none";

        alert("Photo updated successfully.");

        loadPhotos();

    }

    catch(error){

        loading.style.display = "none";

        console.error(error);

        alert("Failed to update photo.");

    }

}
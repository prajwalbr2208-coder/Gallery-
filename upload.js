// ======================================
// FIREBASE IMPORTS
// ======================================

import { db } from "./firebase.js";

import {
    collection,
    addDoc,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/12.15.0/firebase-firestore.js";

// ======================================
// CHECK ADMIN LOGIN
// ======================================

checkAdminLogin();

// ======================================
// ELEMENTS
// ======================================

const uploadForm = document.getElementById("uploadForm");
const photoInput = document.getElementById("photoInput");
const previewImage = document.getElementById("previewImage");

// ======================================
// IMAGE PREVIEW
// ======================================

photoInput.addEventListener("change", function () {

    const file = this.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = function (e) {

        previewImage.src = e.target.result;

    };

    reader.readAsDataURL(file);

});

// ======================================
// UPLOAD FORM
// ======================================

uploadForm.addEventListener("submit", function (e) {

    e.preventDefault();

    uploadPhoto();

});

// ======================================
// UPLOAD PHOTO
// ======================================

async function uploadPhoto() {

    const file = photoInput.files[0];

    if (!file) {

        alert("Please select a photo.");

        return;

    }

    const title = document.getElementById("photoTitle").value.trim();

    const category = document.getElementById("photoCategory").value;

    const description = document.getElementById("photoDescription").value.trim();

    try {

        // Upload Image to Cloudinary

        const formData = new FormData();

        formData.append("file", file);

        formData.append("upload_preset", "photo_gallery");

        const response = await fetch(
            "https://api.cloudinary.com/v1_1/zg7ac8k3/image/upload",
            {
                method: "POST",
                body: formData
            }
        );

        const data = await response.json();

        if (!data.secure_url) {

            alert("Image upload failed.");

            return;

        }

        // Save Details to Firestore

        await addDoc(collection(db, "photos"), {

            title: title,

            category: category,

            description: description,

            image: data.secure_url,

            views: 0,

            createdAt: serverTimestamp()

        });

        alert("Photo Uploaded Successfully!");

        uploadForm.reset();

        previewImage.src =
            "https://placehold.co/400x250?text=Photo+Preview";

    }

    catch (error) {

        console.error(error);

        alert("Upload Failed!");

    }

}

// ======================================
// CHECK ADMIN LOGIN
// ======================================

function checkAdminLogin() {

    if (localStorage.getItem("adminLoggedIn") !== "true") {

        window.location.href = "admin-login.html";

    }

}
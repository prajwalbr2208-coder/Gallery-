// ======================================
// ELEMENTS
// ======================================

const profileImage =
document.getElementById("profileImage");

const profileInput =
document.getElementById("profileInput");

const userName =
document.getElementById("userName");

const userMobile =
document.getElementById("userMobile");

const favoriteCount =
document.getElementById("favoriteCount");

const viewCount =
document.getElementById("viewCount");

const downloadCount =
document.getElementById("downloadCount");

const viewer =
document.getElementById("viewer");

const viewerImage =
document.getElementById("viewerImage");

const closeViewer =
document.getElementById("closeViewer");

const logoutBtn =
document.getElementById("logoutBtn");

// ======================================
// LOAD PROFILE
// ======================================

loadProfile();

function loadProfile(){

    userName.textContent =
        localStorage.getItem("userName")
        || "Guest User";

    userMobile.textContent =
        localStorage.getItem("userMobile")
        || "+91 **********";

    const savedPhoto =
        localStorage.getItem("profilePhoto");

    if(savedPhoto){

        profileImage.src = savedPhoto;

    }

}

// ======================================
// CHANGE PROFILE PHOTO
// ======================================

profileInput.addEventListener("change",function(){

    const file = this.files[0];

    if(!file){

        return;

    }

    const reader =
        new FileReader();

    reader.onload = function(e){

        profileImage.src =
            e.target.result;

        localStorage.setItem(
            "profilePhoto",
            e.target.result
        );

        alert(
            "Profile photo updated successfully."
        );

    };

    reader.readAsDataURL(file);

});

// ======================================
// LOAD STATISTICS
// ======================================

loadStatistics();

function loadStatistics(){

    // Favorites

    const favorites =
        JSON.parse(
            localStorage.getItem("favoritePhotos")
        ) || [];

    favoriteCount.textContent =
        favorites.length;

    // Total Views

    const views =
        Number(
            localStorage.getItem("totalViews")
        ) || 0;

    viewCount.textContent =
        views;

    // Downloads

    const downloads =
        Number(
            localStorage.getItem("totalDownloads")
        ) || 0;

    downloadCount.textContent =
        downloads;

}

// ======================================
// PROFILE PHOTO FULL SCREEN
// ======================================

let holdTimer;

// Mouse (Desktop)

profileImage.addEventListener("mousedown",function(){

    holdTimer = setTimeout(function(){

        viewer.style.display = "flex";

        viewerImage.src = profileImage.src;

    },500);

});

profileImage.addEventListener("mouseup",function(){

    clearTimeout(holdTimer);

});

profileImage.addEventListener("mouseleave",function(){

    clearTimeout(holdTimer);

});

// Touch (Mobile)

profileImage.addEventListener("touchstart",function(){

    holdTimer = setTimeout(function(){

        viewer.style.display = "flex";

        viewerImage.src = profileImage.src;

    },500);

});

profileImage.addEventListener("touchend",function(){

    clearTimeout(holdTimer);

});

profileImage.addEventListener("touchcancel",function(){

    clearTimeout(holdTimer);

});

// ======================================
// LOGOUT
// ======================================

logoutBtn.addEventListener("click", function (e) {

    e.preventDefault();

    const confirmLogout = confirm(
        "Are you sure you want to logout?"
    );

    if (!confirmLogout) {

        return;

    }

    localStorage.removeItem("userLoggedIn");

    localStorage.removeItem("demoOTP");

    alert("Logged out successfully.");

    window.location.href = "user-login.html";

});

// ======================================
// CLOSE IMAGE VIEWER
// ======================================

closeViewer.addEventListener("click", function () {

    viewer.style.display = "none";

});

viewer.addEventListener("click", function (e) {

    if (e.target === viewer) {

        viewer.style.display = "none";

    }

});

// ======================================
// ESC KEY CLOSE (DESKTOP)
// ======================================

document.addEventListener("keydown", function (e) {

    if (e.key === "Escape") {

        viewer.style.display = "none";

    }

});

// ======================================
// AUTO REFRESH PROFILE
// ======================================

window.addEventListener("focus", function () {

    loadProfile();

    loadStatistics();

});

document.addEventListener("visibilitychange", function () {

    if (!document.hidden) {

        loadProfile();

        loadStatistics();

    }

});

// ======================================
// PAGE LOAD
// ======================================

window.addEventListener("load", function () {

    loadProfile();

    loadStatistics();

});
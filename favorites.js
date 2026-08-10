// ======================================
// ELEMENTS
// ======================================

const gallery = document.getElementById("favoritesGallery");
const favoriteCount = document.getElementById("favoriteCount");
const emptyState = document.getElementById("emptyState");

const searchInput = document.getElementById("searchInput");

const viewer = document.getElementById("viewer");
const viewerImage = document.getElementById("viewerImage");
const viewerTitle = document.getElementById("viewerTitle");
const viewerDescription = document.getElementById("viewerDescription");
const closeViewer = document.getElementById("closeViewer");

let favorites = [];

// ======================================
// LOAD FAVORITES
// ======================================

loadFavorites();

function loadFavorites() {

    favorites = JSON.parse(localStorage.getItem("favoritePhotos")) || [];

    favoriteCount.textContent = favorites.length + " Photos";

    if (favorites.length === 0) {

        gallery.innerHTML = "";

        emptyState.style.display = "block";

        return;

    }

    emptyState.style.display = "none";

    displayFavorites(favorites);

}

// ======================================
// DISPLAY FAVORITES
// ======================================

function displayFavorites(data) {

    gallery.innerHTML = "";

    data.forEach(photo => {

        gallery.innerHTML += `

        <div class="photo-card">

            <img
                src="${photo.image}"
                onclick="openViewer(
                '${photo.image}',
                \`${photo.title}\`,
                \`${photo.description || ""}\`
                )">

            <div class="photo-info">

                <h3>${photo.title}</h3>

                <p>${photo.description || ""}</p>

                <button
                    class="remove-btn"
                    onclick="removeFavorite(${photo.id})">

                    ❤️ Remove

                </button>

            </div>

        </div>

        `;

    });

}

// ======================================
// REMOVE FAVORITE
// ======================================

window.removeFavorite = function(id) {

    favorites = favorites.filter(photo => photo.id !== id);

    localStorage.setItem(
        "favoritePhotos",
        JSON.stringify(favorites)
    );

    loadFavorites();

}

// ======================================
// SEARCH
// ======================================

searchInput.addEventListener("input", function () {

    const value = this.value.toLowerCase();

    const filtered = favorites.filter(photo =>

        photo.title.toLowerCase().includes(value) ||

        (photo.description || "")
        .toLowerCase()
        .includes(value)

    );

    displayFavorites(filtered);

});

// ======================================
// IMAGE VIEWER
// ======================================

window.openViewer = function(image, title, description) {

    viewer.style.display = "flex";

    viewerImage.src = image;

    viewerTitle.textContent = title;

    viewerDescription.textContent = description;

}

// ======================================
// CLOSE VIEWER
// ======================================

closeViewer.onclick = function() {

    viewer.style.display = "none";

}

viewer.onclick = function(e) {

    if (e.target === viewer) {

        viewer.style.display = "none";

    }

}
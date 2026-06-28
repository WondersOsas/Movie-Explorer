// ===============================================
// 🎬 Movie Explorer App
// Part 1 - Setup, Search & Display Movies
// ===============================================

// ======================
// OMDb API Key
// ======================
const API_KEY = "PASTE_YOUR_API_KEY_HERE";

// ======================
// HTML Elements
// ======================
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const movieContainer = document.getElementById("movieContainer");
const loading = document.getElementById("loading");
const message = document.getElementById("message");

// Modal Elements
const modal = document.getElementById("movieModal");
const closeBtn = document.querySelector(".close-btn");

const modalPoster = document.getElementById("modalPoster");
const modalTitle = document.getElementById("modalTitle");
const modalRating = document.getElementById("modalRating");
const modalGenre = document.getElementById("modalGenre");
const modalReleased = document.getElementById("modalReleased");
const modalRuntime = document.getElementById("modalRuntime");
const modalDirector = document.getElementById("modalDirector");
const modalActors = document.getElementById("modalActors");
const modalLanguage = document.getElementById("modalLanguage");
const modalPlot = document.getElementById("modalPlot");
const favoritesContainer = document.getElementById("favoritesContainer");
const seenGrid = document.getElementById("seenGrid");

let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

const defaultSeenMovies = [
    {
        Title: "Inception",
        Poster: "https://upload.wikimedia.org/wikipedia/en/7/7f/Inception_ver3.jpg"
    },
    {
        Title: "The Matrix",
        Poster: "https://upload.wikimedia.org/wikipedia/en/c/c1/The_Matrix_Poster.jpg"
    },
    {
        Title: "Interstellar",
        Poster: "https://upload.wikimedia.org/wikipedia/en/b/bc/Interstellar_film_poster.jpg"
    },
    {
        Title: "Spirited Away",
        Poster: "https://upload.wikimedia.org/wikipedia/en/3/30/Spirited_Away_Japanese_poster.jpg"
    }
];

// ======================
// Search Movies
// ======================
async function searchMovies() {

    const movieName = searchInput.value.trim();

    if (movieName === "") {
        message.textContent = "Please enter a movie name.";
        return;
    }

    loading.classList.remove("hidden");
    message.textContent = "";
    movieContainer.innerHTML = "";

    try {

        const response = await fetch(
            `https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(movieName)}`
        );

        const data = await response.json();

        loading.classList.add("hidden");

        if (data.Response === "False") {
            message.textContent = data.Error;
            return;
        }

        displayMovies(data.Search);

        animateMovieCards();

        scrollToMovies();

    } catch (error) {

        loading.classList.add("hidden");

        message.textContent =
            "Unable to fetch movies. Please check your internet connection.";

        console.error(error);

    }

}

// ======================
// Display Movies
// ======================
function displayMovies(movies) {

    movieContainer.innerHTML = "";

    movies.forEach(movie => {

        const poster =
            movie.Poster !== "N/A"
                ? movie.Poster
                : "https://via.placeholder.com/300x450?text=No+Image";

        const card = document.createElement("div");

        card.className = "movie-card";

        card.innerHTML = `

            <img src="${poster}" alt="${movie.Title}">

            <div class="movie-info">

                <h2>${movie.Title}</h2>

                <p><strong>Year:</strong> ${movie.Year}</p>

                <p><strong>Type:</strong> ${movie.Type}</p>

                <div class="card-buttons">

                    <button class="details-btn">

                        View Details

                    </button>

                    <button class="favorite-btn" type="button">
                        ${isMovieFavorite(movie.imdbID) ? "Saved" : "Save"}
                    </button>

                </div>

            </div>

        `;

        // Open Movie Details
        card.querySelector(".details-btn").addEventListener("click", () => {
            showMovieDetails(movie.imdbID);
        });

        // Add to Favorites
        card.querySelector(".favorite-btn").addEventListener("click", () => {
            addToFavorites(movie);
            displayMovies(movies);
        });

        movieContainer.appendChild(card);

    });

}

// ======================
// Animate Movie Cards
// ======================
function animateMovieCards() {

    const cards = document.querySelectorAll(".movie-card");

    cards.forEach((card, index) => {

        card.style.opacity = "0";
        card.style.transform = "translateY(40px)";

        setTimeout(() => {

            card.style.transition =
                "all .6s cubic-bezier(.22,.61,.36,1)";

            card.style.opacity = "1";
            card.style.transform = "translateY(0)";

        }, index * 120);

    });

}

function animateSeenCards() {
    const cards = document.querySelectorAll(".seen-card");
    cards.forEach((card, index) => {
        card.style.opacity = "0";
        card.style.transform = "translateY(24px)";
        setTimeout(() => {
            card.style.transition = "all .5s ease";
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
        }, index * 100);
    });
}

function animateSectionHeaders() {
    const headers = document.querySelectorAll("header h1, header p, .favorites-section h2, .seen-section h2");
    headers.forEach((header, index) => {
        header.style.opacity = "0";
        header.style.transform = "translateY(18px)";
        setTimeout(() => {
            header.style.transition = "all .55s ease";
            header.style.opacity = "1";
            header.style.transform = "translateY(0)";
        }, index * 80);
    });
}

// ======================
// Smooth Scroll
// ======================
function scrollToMovies() {

    movieContainer.scrollIntoView({

        behavior: "smooth",
        block: "start"

    });

}

// ======================
// Toast Notification
// ======================
function showToast(text) {

    const toast = document.createElement("div");

    toast.className = "toast";

    toast.textContent = text;

    document.body.appendChild(toast);

    setTimeout(() => {

        toast.classList.add("show");

    }, 100);

    setTimeout(() => {

        toast.classList.remove("show");

        setTimeout(() => {

            toast.remove();

        }, 400);

    }, 2500);

}

// ======================
// Search Button Animation
// ======================
function animateSearchButton() {

    searchBtn.animate([

        { transform: "scale(1)" },
        { transform: "scale(.92)" },
        { transform: "scale(1)" }

    ], {

        duration: 350

    });

}

// ======================
// Page Load Animation
// ======================
window.addEventListener("load", () => {

    document.querySelector("header").animate([

        {

            opacity: 0,
            transform: "translateY(-40px)"

        },

        {

            opacity: 1,
            transform: "translateY(0)"

        }

    ], {

        duration: 900,
        easing: "ease-out"

    });

    renderFavorites();
    renderSeenGallery();
    animateSectionHeaders();
    animateSeenCards();

});

// ======================
// Event Listeners
// ======================
searchBtn.addEventListener("click", () => {

    animateSearchButton();

    searchMovies();

});

searchInput.addEventListener("keypress", (event) => {

    if (event.key === "Enter") {

        animateSearchButton();

        searchMovies();

    }

});

// ===============================================
// 🎬 Movie Explorer App
// Part 2 - Movie Details Modal
// Paste this BELOW Part 1
// ===============================================

// ======================
// Show Movie Details
// ======================
async function showMovieDetails(imdbID) {

    loading.classList.remove("hidden");

    try {

        const response = await fetch(
            `https://www.omdbapi.com/?apikey=${API_KEY}&i=${imdbID}&plot=full`
        );

        const movie = await response.json();

        loading.classList.add("hidden");

        if (movie.Response === "False") {
            showToast("Movie details not found.");
            return;
        }

        populateModal(movie);

        openModal();

    } catch (error) {

        loading.classList.add("hidden");

        console.error(error);

        showToast("Unable to load movie details.");

    }

}

// ======================
// Populate Modal
// ======================
function populateModal(movie) {

    modalPoster.src =
        movie.Poster !== "N/A"
            ? movie.Poster
            : "https://via.placeholder.com/300x450?text=No+Image";

    modalPoster.alt = movie.Title;

    modalTitle.textContent = movie.Title;

    modalRating.innerHTML = `
        <span class="rating-badge">
            ⭐ ${movie.imdbRating}
        </span>
    `;

    modalGenre.textContent = movie.Genre;

    modalReleased.textContent = movie.Released;

    modalRuntime.textContent = movie.Runtime;

    modalDirector.textContent = movie.Director;

    modalActors.textContent = movie.Actors;

    modalLanguage.textContent = movie.Language;

    modalPlot.textContent = movie.Plot;

}

// ======================
// Modal Debug
// ======================
function logModalState(action) {
    console.log(`[Modal Debug] ${action} -> classList:`, modal.className);
    console.log(`[Modal Debug] hidden present:`, modal.classList.contains("hidden"));
}

// ======================
// Open Modal
// ======================
function openModal() {

    modal.classList.remove("hidden");
    logModalState("openModal after remove hidden");

    modal.animate(

        [

            {
                opacity: 0
            },

            {
                opacity: 1
            }

        ],

        {

            duration: 250,
            easing: "ease-out"

        }

    );

    const modalBox = modal.querySelector(".modal-content");

    modalBox.animate(

        [

            {
                transform: "scale(.85)",
                opacity: 0
            },

            {
                transform: "scale(1)",
                opacity: 1
            }

        ],

        {

            duration: 350,
            easing: "ease-out"

        }

    );

}

// ======================
// Favorites
// ======================
function saveFavorites() {
    localStorage.setItem("favorites", JSON.stringify(favorites));
}

function isMovieFavorite(imdbID) {
    return favorites.some((movie) => movie.imdbID === imdbID);
}

function addToFavorites(movie) {
    if (isMovieFavorite(movie.imdbID)) {
        showToast("Movie already in favorites.");
        return;
    }

    favorites.push({
        imdbID: movie.imdbID,
        Title: movie.Title,
        Year: movie.Year,
        Type: movie.Type,
        Poster: movie.Poster
    });

    saveFavorites();
    renderFavorites();
    renderSeenGallery();
    showToast("Added to favorites.");
}

function removeFromFavorites(imdbID) {
    favorites = favorites.filter((movie) => movie.imdbID !== imdbID);
    saveFavorites();
    renderFavorites();
    renderSeenGallery();
    showToast("Removed from favorites.");
}

function renderFavorites() {
    favoritesContainer.innerHTML = "";

    if (favorites.length === 0) {
        favoritesContainer.innerHTML = "<p>No favourite movies yet.</p>";
        return;
    }

    favorites.forEach((movie) => {
        const poster =
            movie.Poster !== "N/A"
                ? movie.Poster
                : "https://via.placeholder.com/300x450?text=No+Image";

        const card = document.createElement("div");
        card.className = "favorite-card";

        card.innerHTML = `
            <img src="${poster}" alt="${movie.Title}">
            <h3>${movie.Title}</h3>
            <p><strong>Year:</strong> ${movie.Year}</p>
            <p><strong>Type:</strong> ${movie.Type}</p>
            <button class="remove-btn" type="button">Remove</button>
        `;

        card.querySelector(".remove-btn").addEventListener("click", () => {
            removeFromFavorites(movie.imdbID);
        });

        card.addEventListener("click", (event) => {
            if (!event.target.classList.contains("remove-btn")) {
                showMovieDetails(movie.imdbID);
            }
        });

        favoritesContainer.appendChild(card);
    });
}

function renderSeenGallery() {
    if (!seenGrid) return;
    seenGrid.innerHTML = "";

    const sourceMovies = favorites.length > 0 ? favorites : defaultSeenMovies;

    sourceMovies.forEach((movie) => {
        const poster =
            movie.Poster && movie.Poster !== "N/A"
                ? movie.Poster
                : "https://via.placeholder.com/220x330?text=No+Image";

        const card = document.createElement("div");
        card.className = "seen-card";

        card.innerHTML = `
            <img src="${poster}" alt="${movie.Title} poster">
            <p>${movie.Title}</p>
        `;

        if (movie.imdbID) {
            card.style.cursor = "pointer";
            card.addEventListener("click", () => {
                showMovieDetails(movie.imdbID);
            });
        }

        seenGrid.appendChild(card);
    });
}

// ======================
// Close Modal
// ======================
function closeModal() {

    const modalBox = modal.querySelector(".modal-content");

    modalBox.animate(

        [

            {
                transform: "scale(1)",
                opacity: 1
            },

            {
                transform: "scale(.85)",
                opacity: 0
            }

        ],

        {

            duration: 250,
            easing: "ease-in"

        }

    );

    setTimeout(() => {

        modal.classList.add("hidden");
        logModalState("closeModal after add hidden");

    }, 230);

}

// ======================
// Close Events
// ======================

closeBtn.addEventListener("click", closeModal);

window.addEventListener("click", (event) => {

    console.log("[Modal Debug] click target:", event.target, "modal element:", modal);

    if (event.target === modal) {

        closeModal();

    }

});

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

        closeModal();

    }

});

// ======================
// Random Card Pulse
// ======================
function randomMoviePulse() {

    const cards = document.querySelectorAll(".movie-card");

    if (cards.length === 0) return;

    const randomCard = cards[Math.floor(Math.random() * cards.length)];

    randomCard.animate(

        [

            {
                transform: "scale(1)"
            },

            {
                transform: "scale(1.03)"
            },

            {
                transform: "scale(1)"
            }

        ],

        {

            duration: 800

        }

    );

}

setInterval(randomMoviePulse, 5000);

// ======================
// Floating Background
// ======================
setInterval(() => {

    const circle = document.createElement("div");

    circle.className = "floating-circle";

    circle.style.left = Math.random() * 100 + "vw";

    const size = Math.random() * 100 + 40;

    circle.style.width = size + "px";
    circle.style.height = size + "px";

    document.body.appendChild(circle);

    setTimeout(() => {

        circle.remove();

    }, 10000);

}, 3000);

// ======================
// Search Input Focus Effect
// ======================
searchInput.addEventListener("focus", () => {

    searchInput.animate(

        [

            {
                transform: "scale(1)"
            },

            {
                transform: "scale(1.02)"
            }

        ],

        {

            duration: 200,
            fill: "forwards"

        }

    );

});

searchInput.addEventListener("blur", () => {

    searchInput.animate(

        [

            {
                transform: "scale(1.02)"
            },

            {
                transform: "scale(1)"
            }

        ],

        {

            duration: 200,
            fill: "forwards"

        }

    );

});


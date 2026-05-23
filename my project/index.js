const OMDB_KEY = "12ed6a9d";

const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const moviesContainer = document.getElementById("moviesContainer");

const popup = document.getElementById("popup");
const popupDetails = document.getElementById("popupDetails");
const closePopup = document.getElementById("closePopup");

// POPULAR MOVIES TO SHOW ON HOME PAGE
const popularMovies = ["Animal", "money heist", "stranger things", "Baahubali", "Avengers", "Inception", "The Dark Knight", "Titanic", "RRR", "Baahubali 2", "Transformers", "Arjun Reddy", "Magadheera", "Sex", "Rx 100", "Yamadonga", "jai lava kusa", "salaar", "saaho", "pushpa:The Rise", "kalki 2898 AD", "hanu man", "rangasthalam", "ala vaikunthapuramloo", "guntur kaaram", "arya", "aditya 369", "devara", "major", "hit", "pushpa:The Rule"];

window.addEventListener("DOMContentLoaded", () => {
    loadHomeMovies();
});

// LOAD HOME PAGE MOVIES
async function loadHomeMovies() {
    moviesContainer.innerHTML = "";
    for (let title of popularMovies) {
        const url = `https://www.omdbapi.com/?apikey=${OMDB_KEY}&t=${encodeURIComponent(title)}`;
        const response = await fetch(url);
        const data = await response.json();

        if (data.Response === "True") {
            displayMovie(data);
        }
    }
}

// SEARCH MOVIES
async function searchMovies() {
    const query = searchInput.value.trim();
    if (!query) return;

    const url = `https://www.omdbapi.com/?apikey=${OMDB_KEY}&s=${query}`;
    const response = await fetch(url);
    const data = await response.json();

    if (data.Response === "True") {
        moviesContainer.innerHTML = "";
        data.Search.forEach(movie => displayMovie(movie));
    } else {
        moviesContainer.innerHTML = "<p>No movies found.</p>";
    }
}

// DISPLAY SINGLE MOVIE CARD
function displayMovie(movie) {
    const poster = movie.Poster !== "N/A" ?
        movie.Poster :
        "https://via.placeholder.com/300x450?text=No+Image";

    let card = document.createElement("div");
    card.className = "movie-card";

    card.innerHTML = `
        <img src="${poster}">
        <h3>${movie.Title}</h3>
        <p>${movie.Year}</p>

        <button onclick="viewDetails('${movie.imdbID}')">View Cast</button>
        <button onclick="watchTrailer('${movie.Title}')">▶ Watch Trailer</button>
        <button onclick="showRating('${movie.imdbID}')">⭐ IMDb Rating</button>
    `;

    moviesContainer.appendChild(card);
}

// VIEW DETAILS POPUP
async function viewDetails(id) {
    const res = await fetch(`https://www.omdbapi.com/?apikey=${OMDB_KEY}&i=${id}`);
    const movie = await res.json();

    popupDetails.innerHTML = `
        <h2>${movie.Title}</h2>
        <p><strong>Actors:</strong> ${movie.Actors}</p>
        <p><strong>Director:</strong> ${movie.Director}</p>
        <p><strong>Plot:</strong> ${movie.Plot}</p>
    `;

    popup.style.display = "block";
}

// CLOSE POPUP
closePopup.onclick = () => popup.style.display = "none";

// WATCH TRAILER
function watchTrailer(title) {
    const url = `https://www.youtube.com/results?search_query=${encodeURIComponent(title + " trailer")}`;
    window.open(url, "_blank");
}

// SHOW IMDb RATING
async function showRating(imdbID) {
    try {
        const res = await fetch(`https://www.omdbapi.com/?apikey=${OMDB_KEY}&i=${imdbID}`);
        const movie = await res.json();

        if (movie.imdbRating && movie.imdbRating !== "N/A") {
            alert(`${movie.Title} IMDb Rating: ${movie.imdbRating}/10`);
        } else {
            alert(`IMDb Rating not available for ${movie.Title}`);
        }
    } catch (err) {
        alert("Could not fetch IMDb rating.");
        console.error(err);
    }
}

// EVENT LISTENERS
searchBtn.addEventListener("click", searchMovies);
searchInput.addEventListener("keyup", (e) => {
    if (e.key === "Enter") searchMovies();
});
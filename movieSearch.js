const API_KEY = "4b168659";

const inputField = document.getElementById("searchField");
const moviesContainer = document.getElementById("movies");
const message = document.getElementById("message");
const loader = document.getElementById("loader");
const errorText = document.getElementById("errorText");

inputField.addEventListener("input", onInputChange);

async function onInputChange(event) {
    const query = event.target.value.trim();

    hideError();
    moviesContainer.innerHTML = "";

    if (query.length < 3) {
        message.textContent = "Type at least 3 letters";
        message.classList.remove("hidden");
        return;
    }

    message.classList.add("hidden");

    const movies = await fetchMovies(query);

    if (!movies.length) {
        message.textContent = "No movies found";
        message.classList.remove("hidden");
        return;
    }

    renderMovies(movies);
}

async function fetchMovies(searchText) {
    showLoader();

    let results = [];

    try {
        const response = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&s=${searchText}`);
        const data = await response.json();

        if (data.Response === "False") {
            throw new Error(data.Error);
        }

        results = data.Search;
    } catch (err) {
        errorText.textContent = err.message;
        errorText.classList.remove("hidden");
    } finally {
        hideLoader();
    }

    return results;
}

function renderMovies(movies) {
    const sorted = [...movies].sort((a, b) => Number(a.Year) - Number(b.Year));

    sorted.forEach(({ Title, Year, Poster, Type }) => {
        let imgSrc = Poster;
        if (!Poster || Poster === "N/A") {
            imgSrc = "https://via.placeholder.com/300x450?text=No+Image";
        }

        const movieCard = `
            <div class="movie-card">
                <img src="${imgSrc}" alt="${Title}">
                <h3>${Title}</h3>
                <p>Year: ${Year}</p>
                <p>Type: ${Type}</p>
            </div>
        `;

        moviesContainer.innerHTML += movieCard;
    });
}

function showLoader() {
    loader.classList.remove("hidden");
}

function hideLoader() {
    loader.classList.add("hidden");
}

function hideError() {
    errorText.classList.add("hidden");
}
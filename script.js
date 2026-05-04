let currentUser = null;
let selectedMovieId = null;

let movies = [
    {
        id: 1,
        title: "Spider-Man 2",
        genre: "Action",
        year: 2004,
        description: "Peter Parker struggles with responsibility while facing Doctor Octopus.",
        poster: "images/spiderman2.jpg",
        reviews: [
            {
                user: "Peter",
                text: "One of the best superhero movies ever made.",
                rating: 5,
                likes: 4
            }
        ]
    },
    {
        id: 2,
        title: "The Dark Knight",
        genre: "Action",
        year: 2008,
        description: "Batman faces the Joker in Gotham City.",
        poster: "images/darkknight.jpg",
        reviews: [
            {
                user: "Bruce",
                text: "Amazing story, acting, and action.",
                rating: 5,
                likes: 6
            }
        ]
    },
    {
        id: 3,
        title: "Interstellar",
        genre: "Sci-Fi",
        year: 2014,
        description: "A team travels through space to save humanity.",
        poster: "images/interstellar.jpg",
        reviews: [
            {
                user: "Cooper",
                text: "Emotional and visually beautiful.",
                rating: 5,
                likes: 5
            }
        ]
    },
    {
        id: 4,
        title: "La La Land",
        genre: "Drama",
        year: 2016,
        description: "A musician and actress fall in love while chasing their dreams.",
        poster: "images/lalaland.jpg",
        reviews: [
            {
                user: "Sebastian",
                text: "Great music and emotional ending.",
                rating: 4,
                likes: 2
            }
        ]
    },
    {
        id: 5,
        title: "Superbad",
        genre: "Comedy",
        year: 2007,
        description: "Two high school friends have one last party before graduation.",
        poster: "images/superbad.jpg",
        reviews: [
            {
                user: "Seth",
                text: "Still really funny.",
                rating: 4,
                likes: 3
            }
        ]
    },
    {
        id: 6,
        title: "Scream",
        genre: "Horror",
        year: 1996,
        description: "A masked man kills teenagers in a small town.",
        poster: "images/scream.jpg",
        reviews: [
            {
                user: "Sidney",
                text: "A classic horror movie.",
                rating: 5,
                likes: 7
            }
        ]
    }
];

function saveData() {
    localStorage.setItem("movies", JSON.stringify(movies));
}

function loadData() {
    let savedMovies = localStorage.getItem("movies");

    if (savedMovies) {
        movies = JSON.parse(savedMovies);
    }
}

function showPage(pageId) {
    let pages = document.querySelectorAll(".page");

    pages.forEach(function(page) {
        page.classList.add("hidden");
    });

    document.getElementById(pageId).classList.remove("hidden");

    if (pageId === "movies") {
        displayMovies();
    }

    if (pageId === "recommendations") {
        displayRecommendations();
    }
}

function login() {
    let username = document.getElementById("usernameInput").value.trim();

    if (username === "") {
        alert("Please enter a username.");
        return;
    }

    currentUser = username;
    localStorage.setItem("currentUser", currentUser);

    document.getElementById("loginStatus").innerText = "Logged in as " + currentUser;
    document.getElementById("usernameInput").value = "";
}

function loadUser() {
    let savedUser = localStorage.getItem("currentUser");

    if (savedUser) {
        currentUser = savedUser;
        document.getElementById("loginStatus").innerText = "Logged in as " + currentUser;
    }
}

function logout() {
    currentUser = null;
    localStorage.removeItem("currentUser");
    document.getElementById("loginStatus").innerText = "Not logged in";
}

function getAverageRating(movie) {
    if (movie.reviews.length === 0) {
        return 0;
    }

    let total = 0;

    movie.reviews.forEach(function(review) {
        total += review.rating;
    });

    return total / movie.reviews.length;
}

function getStarDisplay(rating) {
    let roundedRating = Math.round(rating);
    let stars = "";

    for (let i = 1; i <= 5; i++) {
        if (i <= roundedRating) {
            stars += "★";
        } else {
            stars += "☆";
        }
    }

    return stars;
}

function displayMovies() {
    let movieList = document.getElementById("movieList");
    let genreFilter = document.getElementById("genreFilter").value;
    let ratingSort = document.getElementById("ratingSort").value;

    let filteredMovies = movies.filter(function(movie) {
        return genreFilter === "All" || movie.genre === genreFilter;
    });

    if (ratingSort === "high") {
        filteredMovies.sort(function(a, b) {
            return getAverageRating(b) - getAverageRating(a);
        });
    } else if (ratingSort === "low") {
        filteredMovies.sort(function(a, b) {
            return getAverageRating(a) - getAverageRating(b);
        });
    }

    movieList.innerHTML = "";

    filteredMovies.forEach(function(movie) {
        let average = getAverageRating(movie);

        movieList.innerHTML += `
            <div class="movie-card">
                <div class="movie-layout">
                    <img class="poster" src="${movie.poster}" alt="${movie.title}">
                    <div>
                        <h3>${movie.title}</h3>
                        <p><strong>Genre:</strong> ${movie.genre}</p>
                        <p><strong>Year:</strong> ${movie.year}</p>
                        <p>${movie.description}</p>
                        <p class="stars">
                            Average Rating: ${getStarDisplay(average)}
                            (${average.toFixed(1)})
                        </p>
                        <button onclick="viewDetails(${movie.id})">View Details</button>
                    </div>
                </div>
            </div>
        `;
    });

    if (filteredMovies.length === 0) {
        movieList.innerHTML = "<p>No movies found.</p>";
    }
}

function viewDetails(movieId) {
    selectedMovieId = movieId;

    let movie = movies.find(function(item) {
        return item.id === movieId;
    });

    let average = getAverageRating(movie);

    document.getElementById("detailsContent").innerHTML = `
        <div class="movie-card">
            <div class="movie-layout">
                <img class="poster" src="${movie.poster}" alt="${movie.title}">
                <div>
                    <h2>${movie.title}</h2>
                    <p><strong>Genre:</strong> ${movie.genre}</p>
                    <p><strong>Year:</strong> ${movie.year}</p>
                    <p>${movie.description}</p>
                    <p class="stars">
                        Average Rating: ${getStarDisplay(average)}
                        (${average.toFixed(1)})
                    </p>
                </div>
            </div>
        </div>
    `;

    displayReviews();
    showPage("movieDetails");
}

function addReview() {
    if (currentUser === null) {
        alert("You must log in before submitting a review.");
        return;
    }

    let reviewText = document.getElementById("reviewText").value.trim();
    let reviewRating = parseInt(document.getElementById("reviewRating").value);

    if (reviewText === "") {
        alert("Please write a review.");
        return;
    }

    let movie = movies.find(function(item) {
        return item.id === selectedMovieId;
    });

    movie.reviews.push({
        user: currentUser,
        text: reviewText,
        rating: reviewRating,
        likes: 0
    });

    saveData();

    document.getElementById("reviewText").value = "";
    document.getElementById("reviewRating").value = "5";

    viewDetails(selectedMovieId);
}

function displayReviews() {
    let reviewList = document.getElementById("reviewList");

    let movie = movies.find(function(item) {
        return item.id === selectedMovieId;
    });

    reviewList.innerHTML = "";

    movie.reviews.forEach(function(review, index) {
        reviewList.innerHTML += `
            <div class="review-card">
                <p><strong>${review.user}</strong></p>
                <p class="stars">${getStarDisplay(review.rating)} (${review.rating}/5)</p>
                <p>${review.text}</p>
                <p>Likes: ${review.likes}</p>
                <button onclick="likeReview(${index})">Like / Upvote</button>
            </div>
        `;
    });

    if (movie.reviews.length === 0) {
        reviewList.innerHTML = "<p>No reviews yet.</p>";
    }
}

function likeReview(reviewIndex) {
    if (currentUser === null) {
        alert("You must log in before liking a review.");
        return;
    }

    let movie = movies.find(function(item) {
        return item.id === selectedMovieId;
    });

    movie.reviews[reviewIndex].likes++;

    saveData();
    displayReviews();
}

function displayRecommendations() {
    let recommendationList = document.getElementById("recommendationList");

    let recommendedMovies = movies.slice();

    recommendedMovies.sort(function(a, b) {
        return getAverageRating(b) - getAverageRating(a);
    });

    recommendedMovies = recommendedMovies.slice(0, 3);

    recommendationList.innerHTML = "";

    recommendedMovies.forEach(function(movie) {
        let average = getAverageRating(movie);

        recommendationList.innerHTML += `
            <div class="recommend-card">
                <h3>${movie.title}</h3>
                <p><strong>Genre:</strong> ${movie.genre}</p>
                <p><strong>Year:</strong> ${movie.year}</p>
                <p>${movie.description}</p>
                <p class="stars">
                    Average Rating: ${getStarDisplay(average)}
                    (${average.toFixed(1)})
                </p>
                <button onclick="viewDetails(${movie.id})">View Movie</button>
            </div>
        `;
    });
}

loadData();
loadUser();
displayMovies();
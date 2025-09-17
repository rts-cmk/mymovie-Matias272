//Var
const nowShowingUl = document.getElementById("nowShowingUl")
const popularUl = document.getElementById("popularUl")



// Fetching 
fetch("https://api.themoviedb.org/3/movie/now_playing", {
    headers: {
        accept: "application/json",
        Authorization: `Bearer ${token}`
    }
})
    .then(res => res.json())
    .then(moviesNowShowing => {

        displayMoviesNowShowing(moviesNowShowing)
    })
//
fetch("https://api.themoviedb.org/3/movie/popular", {
    headers: {
        accept: "application/json",
        Authorization: `Bearer ${token}`
    }
})
    .then(res => res.json())
    .then(moviesPopular => {
        displayMoviesPopular(moviesPopular)
    })

// Display Functions
function displayMoviesNowShowing(moviesNowShowing) {
    moviesNowShowing.results.map(movie => {
        let movieCard = /*html*/`
        <a href="">
        <figure class="nowShowingCard">
            <div class="nowShowingImg"><img src="https://image.tmdb.org/t/p/w500${movie.poster_path}" alt="${movie.title}"></div>
            <figcaption class="nowShowingCardText">
                <h3 class="card-titles">${movie.title}</h3>
                <p class="movie-rating">
                <svg width="20" height="20" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M6 9.5L2.47329 11.3541L3.14683 7.42705L0.293661 4.6459L4.23664 4.07295L6 0.5L7.76336 4.07295L11.7063 4.6459L8.85317 7.42705L9.52671 11.3541L6 9.5Z" fill="#FFC319"/></svg>
                ${movie.vote_average.toFixed(1)}/10 IMDb</p>
            </figcaption>
        </figure>
        </a>
        `
        nowShowingUl.insertAdjacentHTML("beforeend", movieCard)
    }).join("")
}
function displayMoviesPopular(moviesPopular) {

    moviesPopular.results.map(movieId => {

        fetch(`https://api.themoviedb.org/3/movie/${movieId.id}`, {
            headers: {
                accept: "application/json",
                Authorization: `Bearer ${token}`
            }
        })
            .then(res => res.json())
            .then(movie => {
                console.log(movie);

    let movieCard = /*html*/`
        <a href="">
        <figure class="popularCard">
            <div class="popularCardImg">
                <img src="https://image.tmdb.org/t/p/w500${movie.poster_path}" alt="">
            </div>
            <figcaption class="popularCardText">
                <h3 class="card-titles">${movie.title}</h3>
                <p class="movie-rating">
                <svg width="16" height="16" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M6 9.5L2.47329 11.3541L3.14683 7.42705L0.293661 4.6459L4.23664 4.07295L6 0.5L7.76336 4.07295L11.7063 4.6459L8.85317 7.42705L9.52671 11.3541L6 9.5Z" fill="#FFC319"/></svg>
                ${movie.vote_average.toFixed(1)}/10 IMDb</p>
                <ul class="popularGenresUl">
                    ${movie.genres.map(genre => {
                        return `<li class="genre">${genre.name}</li>`
                    }).join("")}
                </ul>
                <p>${movie.runtime}</p>

            </figcaption>
         </figure>
        </a>
        `
                popularUl.insertAdjacentHTML("beforeend", movieCard)
            })

    }).join("")

}
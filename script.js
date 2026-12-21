const API_KEY = "e57e855b";
const searchForm = document.querySelector('#searchForm')
const searchInput = document.querySelector('#searchInput')
const moviesGrid = document.querySelector('#moviesGrid')
const sortSelect = document.querySelector('#sortSelect')

// DISPLAY MOVIES
let currentMovies = []

searchForm.addEventListener('submit', (e) => {
  e.preventDefault()
  const searchTerm = searchInput.value.trim()
  if (searchTerm) {
    fetchMovies(searchTerm)
  }
})

async function fetchMovies(searchTerm){
  const res = await fetch(`https://omdbapi.com/?apikey=${API_KEY}&s=${searchTerm}`)
  const data = await res.json()

  if (data.Response === 'True') {
    currentMovies = data.Search
    sortSelect.value = 'default'
    displayMovies(currentMovies)
  } else {
    moviesGrid.innerHTML = '<p>No Movies Found :(</p>'
    currentMovies = []
  }
}


// SORT MOVIES
function displayMovies(movies){
  const movieResults = movies.map((movie) => {
    return `
      <div class="movie__card">
        <img src="${movie.Poster === N/A ? "./assets/placeholder.png" : movie.Poster}" class="movie__poster">
        <h3 class="movie__title">${movie.Title}</h3>
        <p class="movie__year">${movie.Year}</p>
      </div>
    `
  }).join('')

  moviesGrid.innerHTML = movieResults
}

sortSelect.addEventListener('change', (e) => {
  sortMovies(e.target.value)
})

function sortMovies (sortType) {
  let sortedMovies = [...currentMovies] 

  if (sortType === 'oldest__to__newest'){
    sortedMovies.sort((a,b) => parseInt(a.Year) - parseInt(b.Year))
  }

  displayMovies(sortedMovies)
}

fetchMovies("Marvel")


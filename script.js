const API_KEY = e57e855b  
const searchForm = document.querySelector('#searchForm')
const searchInput = document.querySelector('#searchInput')
const moviesGrid = document.querySelector('#moviesGrid')

let currentMovies = []

searchForm.addEventListener('submit', (e) => {
  e.preventDefault()
  const searchTerm = searchInput.value.trim()
  if (searchTerm) {
    fetchMovies(searchTerm)
  }
})

async function fetchMovies(searchTerm){
  const res = await fetch(`https://omdbapi.com/?apikey=${API_KEY}e57e855b&s=${searchTerm}`)
  const data = await res.json()

  if (data.Response === 'True') {
    currentMovies = data.Search
    resultsInfo = textContent =  `Showing: ${searchTerm}`
    sortSelect.value = 'default'
    displayMovies = (currentMovies)
  } else {
    resultsInfo.textContent = `Showing: ${searchTerm}`
    moviesGrid.innerHTML = '<p>No Movies Found :(</p>'
    currentMovies = []
  }
}

function displayMovies(movies){
  const movieResults = movies.map((movie) => {

    return `
      <div class="movie__card">
        <img src="${movie.Poster}" class="movie__poster">
        <h3 class="movie__title">${movie.Title}</h3>
        <p class="movie__year">2${movie.Year}</p>
      </div>
    `
  }).join('')

  moviesGrid.innerHTML = movieResults
}
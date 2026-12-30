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
  try{
    const res = await fetch(`https://omdbapi.com/?apikey=${API_KEY}&s=${searchTerm}`)
    const data = await res.json()
    if (data.Response === 'True') {
      currentMovies = data.Search
      sortSelect.value = 'default'
      displayMovies(currentMovies)
  }
  } 
  catch{
      moviesGrid.innerHTML = '<p>API fetch website is down</p>'
      currentMovies = []
  }
}


// SORT MOVIES
function displayMovies(movies){
  const movieResults = movies.map((movie) => {
    return `
      <div class="movie__card">
        <img src="${movie.Poster}" class="movie__poster" onerror="this.onerror=null; this.src='./assets/placeholder.jpg';" alt="${movie.Title}">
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
  } else if (sortType === 'newest__to__oldest'){
    sortedMovies.sort((a,b) => parseInt(b.Year) - parseInt(a.Year))
  } else if (sortType === 'a__z'){
    sortedMovies.sort((a,b) => a.Title.localeCompare(b.Title))
  } else if (sortType ==='z__a'){
    sortedMovies.sort((a,b) => b.Title.localeCompare(a.Title))
  }

  displayMovies(sortedMovies)
}

fetchMovies("Marvel")


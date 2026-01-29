'use strict';

{
  const form = document.getElementById('form');
  const input = document.getElementById('input');
  const results = document.getElementById('results');
  const movied = document.getElementById('movied');
  const viewLabel = document.getElementById('viewLabel');
  viewLabel.textContent = 'Favorites'

  movied.addEventListener('click', () => {
    results.innerHTML = '';
    input.value = '';
    renderFavorite();
  });

  let currentMovieData = null;
  let favorites = JSON.parse(localStorage.getItem("favMovie")) || [];

  const favBtn = document.getElementById('favBtn');
  favBtn.addEventListener('click', () => {
    if (!currentMovieData) return;
    const id = currentMovieData.imdbID;
    const exists = favorites.some(movie => movie.imdbID === id);
    if (exists) {
      favorites = favorites.filter(movie => movie.imdbID !== id);
    } else {
      favorites.push({
        imdbID: currentMovieData.imdbID,
        Title: currentMovieData.Title,
        Year: currentMovieData.Year,
        Poster: currentMovieData.Poster,
      });
    }
    localStorage.setItem('favMovie', JSON.stringify(favorites));
    favBtn.textContent = exists ? '☆ Add to favorites' : '★ Remove from favorites';
  });

  const closeBtn = document.getElementById('closeBtn');
  closeBtn.addEventListener('click', () => {
    overlay.classList.remove('is-open');
    if (viewLabel.textContent === 'Favorites') {
      renderFavorite();
    }
  });

  const overlay = document.getElementById('overlay');
  overlay.addEventListener('click', (e) => {
    if (e.target === e.currentTarget) {
      overlay.classList.remove('is-open');
    }
    if (viewLabel.textContent === 'Favorites') {
      renderFavorite();
      return;
    }
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let keyword = input.value;
    fetch(`https://www.omdbapi.com/?s=${keyword}&apikey=7415c42e`)
      .then((response) => {
        return response.json();
      })
      .then((data) => {
        renderSearch(data);
      })
  });

  function renderSearch(data) {
    results.innerHTML = '';
    const movies = data.Search;
    console.log(movies);
    if (!data.Search) {
      viewLabel.textContent = 'No search results'
      return;
    }
    movies.forEach(movie => {
      const li = document.createElement('li');
      const img = document.createElement('img');
      const h3 = document.createElement('h3');
      const p = document.createElement('p');
      results.appendChild(li);
      li.append(img, h3, p);
      img.src = movie.Poster;
      h3.textContent = movie.Title;
      p.textContent = movie.Year;
      li.dataset.imdbid = movie.imdbID;
    });
    viewLabel.textContent = 'Search results'
  }

  results.addEventListener('click', (e) => {
    const li = e.target.closest('li');
    if (!li) return;
    const imdbID = li.dataset.imdbid;
    overlay.classList.add('is-open');
    fetch(`https://www.omdbapi.com/?i=${imdbID}&apikey=7415c42e`)
      .then((detailRes) => {
        return detailRes.json();
      })
      .then((detailData) => {
        console.log(detailData);
        currentMovieData = detailData;
        document.getElementById('detailIMG').src = currentMovieData.Poster;
        document.getElementById('detailTitle').textContent = currentMovieData.Title;
        document.getElementById('detailYear').textContent = currentMovieData.Year;
        document.getElementById('detailActors').textContent = currentMovieData.Actors;
        document.getElementById('detailWriter').textContent = currentMovieData.Writer;
        document.getElementById('detailRuntime').textContent = currentMovieData.Runtime;
        const id = currentMovieData.imdbID;
        const exists = favorites.some(movie => movie.imdbID === id);
        if (exists) {
          favBtn.textContent = '★ Remove from favorites';
        } else {
          favBtn.textContent = '☆ Add to favorites';
        }
      });
  })

  function renderFavorite() {
    results.innerHTML = '';
    if (favorites.length === 0) {
      viewLabel.textContent = 'No favorites yet';
    } else {
      viewLabel.textContent = 'Favorites';
    }

    favorites.forEach(favorite => {
      const li = document.createElement('li');
      const img = document.createElement('img');
      const h3 = document.createElement('h3');
      const p = document.createElement('p');
      results.appendChild(li);
      li.append(img, h3, p);
      img.src = favorite.Poster;
      h3.textContent = favorite.Title;
      p.textContent = favorite.Year;
      li.dataset.imdbid = favorite.imdbID;
    });
  }

  renderFavorite();
}
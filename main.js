function toggleTheme() {
  document.body.classList.toggle("dark");
}

function addToWatchlist(movie) {
  let list = JSON.parse(localStorage.getItem("watchlist")) || [];
  list.push(movie);
  localStorage.setItem("watchlist", JSON.stringify(list));
  alert(movie + " added ❤️");
}

function searchMovies() {
  let input = document.getElementById("search").value.toLowerCase();
  let cards = document.querySelectorAll(".card");

  cards.forEach(card => {
    card.style.display =
      card.innerText.toLowerCase().includes(input)
      ? "block"
      : "none";
  });
}
function addToWatchlist(movie) {
  let list = JSON.parse(localStorage.getItem("watchlist")) || [];

  if (!list.includes(movie)) {
    list.push(movie);
    localStorage.setItem("watchlist", JSON.stringify(list));
    alert(movie + " added ❤️");
  } else {
    alert("Already in watchlist!");
  }
}

// عرض الأفلام في صفحة watchlist
function loadWatchlist() {
  let list = JSON.parse(localStorage.getItem("watchlist")) || [];
  let container = document.getElementById("list");

  if (!container) return;

  container.innerHTML = "";

  list.forEach(movie => {
    container.innerHTML += `
      <div class="card">
        <h3>${movie}</h3>
        <button onclick="removeMovie('${movie}')">🗑 Remove</button>
      </div>
    `;
  });
}

// حذف فيلم
function removeMovie(movie) {
  let list = JSON.parse(localStorage.getItem("watchlist")) || [];

  list = list.filter(m => m !== movie);

  localStorage.setItem("watchlist", JSON.stringify(list));

  loadWatchlist();
}

// تشغيل عند فتح الصفحة
window.onload = loadWatchlist;
function login() {
  let email = document.getElementById("email").value;
  let pass = document.getElementById("password").value;

  if (email === "" || pass === "") {
    alert("Please fill all fields");
    return;
  }

  alert("Login successful 🎉");
}
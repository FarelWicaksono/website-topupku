// Logika halaman Beranda: tab kategori & pencarian game
let activeCategory = "playstore";
let allGames = [];

function renderGames(games) {
  const gameList = document.getElementById("game-list");
  gameList.innerHTML = "";

  if (games.length === 0) {
    gameList.innerHTML = "<p>Game tidak ditemukan.</p>";
    return;
  }

  games.forEach(function (game) {
    const card = document.createElement("a");
    card.className = "game-card";
    card.href = "order.html?game=" + encodeURIComponent(game.slug);

    if (game.image) {
      const img = document.createElement("img");
      img.src = game.image;
      img.alt = game.name;
      img.className = "game-logo";
      card.appendChild(img);
    }

    const title = document.createElement("h3");
    title.textContent = game.name;

    const publisher = document.createElement("p");
    publisher.textContent = game.publisher;

    card.appendChild(title);
    card.appendChild(publisher);
    gameList.appendChild(card);
  });
}

function applyFilter() {
  const keyword = document.getElementById("search-game").value.trim().toLowerCase();
  const filtered = allGames.filter(function (game) {
    const matchCategory = game.category === activeCategory;
    const matchKeyword = game.name.toLowerCase().includes(keyword);
    return matchCategory && matchKeyword;
  });

  renderGames(filtered);
}

document.addEventListener("DOMContentLoaded", async function () {
  allGames = await getGames("");
  applyFilter();

  const searchInput = document.getElementById("search-game");
  searchInput.addEventListener("input", applyFilter);

  const tabButtons = document.querySelectorAll(".tab-button");
  tabButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      tabButtons.forEach(function (item) {
        item.classList.remove("active");
      });
      button.classList.add("active");
      activeCategory = button.dataset.category;
      applyFilter();
    });
  });
});

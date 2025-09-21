// 🎮 Define your games here
const games = [
  // General
  { title: "Ascend", path: "games/General/Ascend/index.html" },
  { title: "Awesome Tanks", path: "games/General/Awesome Tanks/index.html" },
  { title: "Bad Piggies", path: "games/General/Bad Piggies/index.html" },
  { title: "Skate It", path: "games/General/Skate It/index.html" },
  { title: "Tomodachi Collection", path: "games/General/Tomodachi Collection/index.html" },
  { title: "Rythm Heaven", path: "games/General/Rythm Heaven/index.html"},

  // 60 Seconds
  { title: "60 Seconds Burger Run", path: "games/60 Seconds/60 Seconds Burger Run/index.html" },
  { title: "60 Seconds Santa Run", path: "games/60 Seconds/60 Seconds Santa Run/index.html" },

  // Amigo Pancho
  { title: "Amigo Pancho", path: "games/Amigo Panchos/Amigo Pancho/index.html" },
  { title: "Amigo Pancho 2", path: "games/Amigo Panchos/Amigo Pancho 2/index.html" },
  { title: "Amigo Pancho 3", path: "games/Amigo Panchos/Amigo Pancho 3/index.html" },
  { title: "Amigo Pancho 4", path: "games/Amigo Panchos/Amigo Pancho 4/index.html" },
  { title: "Amigo Pancho 5", path: "games/Amigo Panchos/Amigo Pancho 5/index.html" },
  { title: "Amigo Pancho 6", path: "games/Amigo Panchos/Amigo Pancho 6/index.html" },

  // Henry Stickman
  { title: "Escaping the Prison", path: "games/Henry Stickman/Escaping the Prison/index.html" },
  { title: "Fleeing the Complex", path: "games/Henry Stickman/Fleeing the Complex/index.html" },
  { title: "Infiltrating the Airship", path: "games/Henry Stickman/Infiltrating the Airship/index.html" },
  { title: "Stealing the Diamond", path: "games/Henry Stickman/Stealing the Diamond/index.html" },

  // Super Mario Bros
  { title: "New Super Mario Bros", path: "games/Super Mario Bros/New Super Mario Bros/index.html" },
  { title: "Super Mario 64", path: "games/Super Mario Bros/Super Mario 64/index.html" },
  
  // Papa Louie
  { title: "Papas Bakeria", path: "games/Papa Louie/Papas Bakeria/index.html" },
  { title: "Papas Burgeria", path: "games/Papa Louie/Papas Burgeria/index.html" },
  { title: "Papas Cheeseria", path: "games/Papa Louie/Papas Cheeseria/index.html" },
  { title: "Papas Cupcakeria", path: "games/Papa Louie/Papas Cupcakeria/index.html" },
  { title: "Papas Donuteria", path: "games/Papa Louie/Papas Donuteria/index.html" },
  { title: "Papas Freezeria", path: "games/Papa Louie/Papas Freezeria/index.html" },
  { title: "Papas Hot Doggeria", path: "games/Papa Louie/Papas Hot Doggeria/index.html" },
  { title: "Papas Pancakeria", path: "games/Papa Louie/Papas Pancakeria/index.html" },
  { title: "Papas Pastaria", path: "games/Papa Louie/Papas Pastaria/index.html" },
  { title: "Papas Pizzeria", path: "games/Papa Louie/Papas Pizzeria/index.html" },
  { title: "Papas Scooperia", path: "games/Papa Louie/Papas Scooperia/index.html" },
  { title: "Papas Sushiria", path: "games/Papa Louie/Papas Sushiria/index.html" },
  { title: "Papas Tacomia", path: "games/Papa Louie/Papas Tacomia/index.html" },
  { title: "Papas Wingeria", path: "games/Papa Louie/Papas Wingeria/index.html" },
];

const gameListEl = document.getElementById("gameList");

// --- 🔍 Create fixed search bar ---
const searchBar = document.createElement("input");
searchBar.type = "text";
searchBar.placeholder = "Search games...";
searchBar.id = "searchBar";
searchBar.style.position = "fixed";
searchBar.style.top = "10px";
searchBar.style.left = "50%";
searchBar.style.transform = "translateX(-50%)";
searchBar.style.zIndex = "1000";
searchBar.style.padding = "8px 12px";
searchBar.style.fontSize = "16px";
searchBar.style.borderRadius = "6px";
searchBar.style.border = "1px solid #ccc";
searchBar.style.width = "250px";
document.body.appendChild(searchBar);

// --- Group games by parent folder ---
const groupedGames = {};
games.forEach((game) => {
  const parts = game.path.split("/");
  const parentFolder = parts.length > 2 ? parts[1] : "General";
  if (!groupedGames[parentFolder]) groupedGames[parentFolder] = [];
  groupedGames[parentFolder].push(game);
});

// --- Track folder open/closed states ---
const folderStates = {};

// --- Generate sections for each folder ---
Object.keys(groupedGames).forEach((folder) => {
  const folderEl = document.createElement("div");
  folderEl.className = "game-folder";

  const header = document.createElement("h2");

  const arrow = document.createElement("span");
  arrow.className = "arrow";
  arrow.textContent = "▶";

  header.appendChild(arrow);
  header.appendChild(document.createTextNode(folder));

  const folderGamesEl = document.createElement("div");
  folderGamesEl.className = "folder-games";

  // Default states (General open, others closed)
  if (folder === "General") {
    folderGamesEl.style.display = "flex";
    arrow.style.transform = "rotate(0deg)";
    folderStates[folder] = true; // open
  } else {
    folderGamesEl.style.display = "none";
    arrow.style.transform = "rotate(90deg)";
    folderStates[folder] = false; // closed
  }

  // Toggle on header click
  header.addEventListener("click", () => {
    const isOpen = folderGamesEl.style.display === "flex";
    if (isOpen) {
      folderGamesEl.style.display = "none";
      arrow.style.transform = "rotate(90deg)";
      folderStates[folder] = false;
    } else {
      folderGamesEl.style.display = "flex";
      arrow.style.transform = "rotate(0deg)";
      folderStates[folder] = true;
    }
  });

  groupedGames[folder].forEach((game) => {
    const card = document.createElement("div");
    card.className = "game-card";
    card.innerHTML = `
      <h3>${game.title}</h3>
      <button onclick="playGame('${game.title}','${game.path}')">Play</button>
    `;
    folderGamesEl.appendChild(card);
  });

  folderEl.appendChild(header);
  folderEl.appendChild(folderGamesEl);
  gameListEl.appendChild(folderEl);
});

// --- 🔍 Filter logic with saved state restore ---
searchBar.addEventListener("input", () => {
  const query = searchBar.value.toLowerCase();

  document.querySelectorAll(".game-folder").forEach((folderEl) => {
    const folderName = folderEl.querySelector("h2").textContent;
    const folderGamesEl = folderEl.querySelector(".folder-games");
    const arrow = folderEl.querySelector(".arrow");

    if (query === "") {
      // Restore saved states
      if (folderStates[folderName]) {
        folderGamesEl.style.display = "flex";
        arrow.style.transform = "rotate(0deg)";
      } else {
        folderGamesEl.style.display = "none";
        arrow.style.transform = "rotate(90deg)";
      }

      // Show all cards again
      folderEl.querySelectorAll(".game-card").forEach((card) => {
        card.style.display = "block";
      });
    } else {
      let hasMatch = false;

      folderEl.querySelectorAll(".game-card").forEach((card) => {
        const title = card.querySelector("h3").textContent.toLowerCase();
        if (title.includes(query)) {
          card.style.display = "block";
          hasMatch = true;
        } else {
          card.style.display = "none";
        }
      });

      if (hasMatch) {
        folderGamesEl.style.display = "flex";
        arrow.style.transform = "rotate(0deg)";
      } else {
        folderGamesEl.style.display = "none";
        arrow.style.transform = "rotate(90deg)";
      }
    }
  });
});

function playGame(title, path) {
  window.location.href = `game.html?title=${encodeURIComponent(title)}&path=${encodeURIComponent(path)}`;
}

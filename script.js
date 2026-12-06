const searchModal =
    document.getElementById("searchModal");

const searchInput =
    document.getElementById("searchInput");


function openSearch() {

    searchModal.classList.add("open");

    setTimeout(() => {
        searchInput.focus();
    }, 100);

}


function closeSearch() {

    searchModal.classList.remove("open");

    searchInput.value = "";

    document.getElementById("searchResults").innerHTML = "";

}


searchModal.addEventListener("click", function(event) {

    if (event.target === searchModal) {
        closeSearch();
    }

});


document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        closeSearch();
    }

});


function searchGames() {

    const value =
        searchInput.value.toLowerCase().trim();

    const games = [
        {
            name: "Snake Reborn",
            url: "games/snake.html"
        },
        {
            name: "Grid Wars",
            url: "games/tic-tac-toe.html"
        },
        {
            name: "RPS Arena",
            url: "games/rps.html"
        },
        {
            name: "Mind Guess",
            url: "games/number-guess.html"
        },
        {
            name: "Memory Flux",
            url: "games/memory.html"
        }
    ];

    const results =
        games.filter(game =>
            game.name.toLowerCase().includes(value)
        );

    const container =
        document.getElementById("searchResults");

    if (!value) {

        container.innerHTML = "";

        return;
    }

    if (results.length === 0) {

        container.innerHTML = `
            <p style="
                color:#777;
                margin-top:20px;
                font-size:13px;
            ">
                No game found.
            </p>
        `;

        return;
    }

    container.innerHTML =
        results.map(game => `
            <a href="${game.url}"
               style="
                    display:block;
                    padding:15px 0;
                    border-bottom:1px solid rgba(255,255,255,.07);
                    font-weight:600;
               ">
                🎮 ${game.name}
            </a>
        `).join("");

}


function filterGames(category, button) {

    const cards =
        document.querySelectorAll(".game-card");

    document
        .querySelectorAll(".filter")
        .forEach(btn => {
            btn.classList.remove("active");
        });

    button.classList.add("active");

    cards.forEach(card => {

        if (
            category === "all" ||
            card.dataset.category === category
        ) {

            card.style.display = "";

        } else {

            card.style.display = "none";

        }

    });

}


function showAllGames() {

    const cards =
        document.querySelectorAll(".game-card");

    cards.forEach(card => {
        card.style.display = "";
    });

}


function notifyMe() {

    alert(
        "🔥 You're on the list! New games are coming soon."
    );

}
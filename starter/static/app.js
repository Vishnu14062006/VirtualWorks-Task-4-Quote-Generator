
/* =========================================
   QUOTEVERSE - INTERACTIVE APPLICATION
========================================= */

const nextButton = document.getElementById("next");
const copyButton = document.getElementById("copy-button");
const favoriteButton = document.getElementById("favorite-button");

const message = document.getElementById("message");
const historyList = document.getElementById("history");
const favoritesList = document.getElementById("favorites-list");
const searchInput = document.getElementById("history-search");

const quoteElement = document.getElementById("quote");
const quoteText = document.getElementById("quote-text");
const quoteAuthor = document.getElementById("quote-author");
const placeholder = document.getElementById("quote-placeholder");

let currentQuote = null;
let historyQuotes = [];

let favorites = loadStorage("quoteverse-favorites", []);
let currentTheme = loadStorage("quoteverse-theme", "light");

/* STORAGE */

function loadStorage(key, fallback) {
    try {
        const value = localStorage.getItem(key);
        return value ? JSON.parse(value) : fallback;
    } catch {
        return fallback;
    }
}

function saveStorage(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch {
        showMessage("Browser storage is unavailable.", true);
    }
}

/* API */

async function api(url) {
    try {
        const response = await fetch(url);
        const data = await response.json().catch(() => null);

        return {
            ok: response.ok,
            status: response.status,
            data
        };
    } catch {
        return {
            ok: false,
            status: 0,
            data: {
                error: "Cannot connect to the server. Please try again."
            }
        };
    }
}

/* MESSAGES */

function showMessage(text, error = false) {
    message.textContent = text;
    message.className = error ? "message error" : "message";
}

/* COUNTERS */

function updateCounters() {
    document.getElementById("quote-count").textContent =
        historyQuotes.length;

    document.getElementById("history-count").textContent =
        historyQuotes.length;

    document.getElementById("favorite-count").textContent =
        favorites.length;
}

/* CURRENT QUOTE */

function showQuote(quote) {
    currentQuote = quote;

    quoteText.textContent = quote.text;
    quoteAuthor.textContent = quote.author;

    quoteElement.hidden = false;
    placeholder.hidden = true;

    copyButton.disabled = false;
    favoriteButton.disabled = false;

    updateFavoriteButton();
}

function isFavorite(quote) {
    return favorites.some(item =>
        item.text === quote.text &&
        item.author === quote.author
    );
}

/* FAVOURITES */

function updateFavoriteButton() {
    if (!currentQuote) return;

    const saved = isFavorite(currentQuote);

    favoriteButton.textContent = saved ? "♥ Saved" : "♡ Save";

    favoriteButton.setAttribute(
        "aria-label",
        saved ? "Remove from favourites" : "Add to favourites"
    );
}

function toggleFavorite() {
    if (!currentQuote) return;

    if (isFavorite(currentQuote)) {
        favorites = favorites.filter(item =>
            !(item.text === currentQuote.text &&
              item.author === currentQuote.author)
        );

        showMessage("Removed from your favourites.");
    } else {
        favorites.unshift(currentQuote);
        showMessage("Added to your favourite collection!");
    }

    saveStorage("quoteverse-favorites", favorites);

    renderFavorites();
    updateCounters();
    updateFavoriteButton();
}

function renderFavorites() {
    favoritesList.replaceChildren();

    const emptyState = document.getElementById("favorites-empty");

    emptyState.hidden = favorites.length > 0;

    favorites.forEach(quote => {
        const card = document.createElement("article");
        card.className = "favorite-card";

        const text = document.createElement("p");
        text.textContent = quote.text;

        const author = document.createElement("small");
        author.textContent = "— " + quote.author;

        const remove = document.createElement("button");
        remove.textContent = "Remove favourite";

        remove.addEventListener("click", () => {
            favorites = favorites.filter(item =>
                !(item.text === quote.text &&
                  item.author === quote.author)
            );

            saveStorage("quoteverse-favorites", favorites);
            renderFavorites();
            updateCounters();
            updateFavoriteButton();

            showMessage("Favourite removed.");
        });

        card.append(text, author, remove);
        favoritesList.appendChild(card);
    });
}

/* HISTORY */

function renderHistory() {
    historyList.replaceChildren();

    const search = searchInput.value.trim().toLowerCase();

    const filtered = historyQuotes.filter(quote =>
        quote.text.toLowerCase().includes(search) ||
        quote.author.toLowerCase().includes(search)
    );

    document.getElementById("history-empty").hidden =
        filtered.length > 0;

    filtered.forEach(quote => {
        const item = document.createElement("li");

        const text = document.createElement("p");
        text.textContent = "“" + quote.text + "”";

        const author = document.createElement("small");
        author.textContent = "— " + quote.author;

        item.append(text, author);
        historyList.appendChild(item);
    });
}

function updateHistory(quotes) {
    historyQuotes = Array.isArray(quotes) ? quotes : [];

    renderHistory();
    updateCounters();
}

/* NEW QUOTE */

async function getQuote() {
    if (nextButton.disabled) return;

    nextButton.disabled = true;
    nextButton.textContent = "Finding inspiration...";

    showMessage("");

    const result = await api("/api/quote");

    if (result.ok && result.data?.quote) {
        showQuote(result.data.quote);
        updateHistory(result.data.history);

        showMessage("A little inspiration for your day!");
    } else {
        showMessage(
            result.data?.error || "Unable to load a quote.",
            true
        );

        if (result.data?.history) {
            updateHistory(result.data.history);
        }
    }

    nextButton.disabled = false;
    nextButton.textContent = "✦ Discover a quote";
}

/* COPY */

async function copyQuote() {
    if (!currentQuote) return;

    const text =
        "“" + currentQuote.text + "”\n— " + currentQuote.author;

    try {
        await navigator.clipboard.writeText(text);
        showMessage("Quote copied successfully!");
    } catch {
        showMessage("Clipboard access is unavailable.", true);
    }
}

/* SHARE */

async function shareQuote() {
    if (!currentQuote) return;

    const text =
        "“" + currentQuote.text + "” — " + currentQuote.author;

    if (navigator.share) {
        try {
            await navigator.share({
                title: "QuoteVerse Inspiration",
                text
            });
        } catch (error) {
            if (error.name !== "AbortError") {
                showMessage("Unable to share this quote.", true);
            }
        }
    } else {
        try {
            await navigator.clipboard.writeText(text);
            showMessage("Sharing unavailable. Quote copied instead!");
        } catch {
            showMessage("Unable to share or copy this quote.", true);
        }
    }
}

/* LOAD HISTORY */

async function loadHistory() {
    const result = await api("/api/history");

    if (result.ok && Array.isArray(result.data)) {
        updateHistory(result.data);
    } else {
        showMessage("Could not load quote history.", true);
    }
}

/* THEME */

function applyTheme() {
    document.body.classList.toggle(
        "dark-theme",
        currentTheme === "dark"
    );

    const button = document.getElementById("theme-toggle");

    if (button) {
        button.textContent =
            currentTheme === "dark" ? "☀ Light mode" : "☾ Dark mode";
    }
}

function toggleTheme() {
    currentTheme = currentTheme === "light" ? "dark" : "light";

    saveStorage("quoteverse-theme", currentTheme);
    applyTheme();
}

/* ADD THEME AND SHARE CONTROLS */

function addExtraControls() {
    const topbarRight = document.querySelector(".topbar-right");

    if (topbarRight && !document.getElementById("theme-toggle")) {
        const themeButton = document.createElement("button");

        themeButton.id = "theme-toggle";
        themeButton.className = "theme-button";
        themeButton.addEventListener("click", toggleTheme);

        topbarRight.appendChild(themeButton);
    }

    const actions = document.querySelector(".secondary-actions");

    if (actions && !document.getElementById("share-button")) {
        const shareButton = document.createElement("button");

        shareButton.id = "share-button";
        shareButton.className = "icon-button";
        shareButton.textContent = "↗ Share";
        shareButton.addEventListener("click", shareQuote);

        actions.appendChild(shareButton);
    }
}

/* EVENT LISTENERS */

nextButton.addEventListener("click", getQuote);
copyButton.addEventListener("click", copyQuote);
favoriteButton.addEventListener("click", toggleFavorite);

searchInput.addEventListener("input", renderHistory);

/* INITIALIZE */

addExtraControls();
applyTheme();
renderFavorites();
updateCounters();
loadHistory();

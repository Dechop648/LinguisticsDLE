
// ========================================
// LINGUISTICSDLE
// Main JavaScript File
// ========================================


// Website Navigation

const navButtons = document.querySelectorAll(".nav-button");
const pages = document.querySelectorAll(".page");

navButtons.forEach(button => {

    button.addEventListener("click", () => {

        navButtons.forEach(nav => {
            nav.classList.remove("active");
        });

        button.classList.add("active");

        pages.forEach(page => {
            page.hidden = true;
        });

        const selectedPage = button.dataset.page;

        document.getElementById(selectedPage).hidden = false;

        button.blur();
    });

});


// ========================================
// Game Settings
// ========================================


// Determine today's puzzle

const today = new Date();

const launchDate = Date.UTC(2026, 11, 15);

const currentDate = Date.UTC(
    today.getFullYear(),
    today.getMonth(),
    today.getDate()
);

const daysSinceLaunch = Math.max(
    0,
    Math.floor(
        (currentDate - launchDate) / 86400000
    )
);


const urlParams = new URLSearchParams(window.location.search);

const practiceValue = urlParams.get("practice");

const practiceIndex = Number(practiceValue);

const isPractice =
    practiceValue !== null &&
    Number.isInteger(practiceIndex) &&
    practiceIndex >= 0 &&
    practiceIndex < wordBank.length;

const puzzleIndex = isPractice
    ? practiceIndex
    : daysSinceLaunch % wordBank.length;

const currentPuzzle = wordBank[puzzleIndex];

const answer = currentPuzzle.word;
const wordLength = answer.length;
const maxGuesses = 6;


document.getElementById("puzzle-number").textContent =
    isPractice
        ? `PRACTICE PUZZLE #${puzzleIndex + 1}`
        : `DAILY PUZZLE #${String(daysSinceLaunch + 1).padStart(3, "0")}`;


// Practice mode selection

const puzzleSelect = document.getElementById("puzzle-select");

puzzleSelect.value = isPractice
    ? String(puzzleIndex)
    : "daily";

puzzleSelect.addEventListener("change", () => {

    const url = new URL(window.location.href);

    if (puzzleSelect.value === "daily") {

        url.searchParams.delete("practice");

    } else {

        url.searchParams.set(
            "practice",
            puzzleSelect.value
        );
    }

    window.location.href = url.toString();

});



let currentRow = 0;
let currentGuess = "";
let gameOver = false;

const gameBoard = document.getElementById("game-board");
const keyboard = document.getElementById("keyboard");
const message = document.getElementById("message");
const nextButton = document.getElementById("next-stage");

document.getElementById("ipa").textContent = currentPuzzle.ipa;


// ========================================
// Create the Guessing Board
// ========================================

function createBoard() {

    gameBoard.innerHTML = "";

    for (let row = 0; row < maxGuesses; row++) {

        const rowElement = document.createElement("div");
        rowElement.classList.add("guess-row");

        for (let col = 0; col < wordLength; col++) {

            const tile = document.createElement("div");

            tile.classList.add("tile");
            tile.id = `tile-${row}-${col}`;

            rowElement.appendChild(tile);
        }

        gameBoard.appendChild(rowElement);
    }
}


// ========================================
// Create the On-Screen Keyboard
// ========================================

function createKeyboard() {

    const keyboardRows = [
        "QWERTYUIOP".split(""),
        "ASDFGHJKL".split(""),
        ["ENTER", ..."ZXCVBNM".split(""), "⌫"]
    ];

    keyboard.innerHTML = "";

    keyboardRows.forEach(row => {

        const rowElement = document.createElement("div");
        rowElement.classList.add("keyboard-row");

        row.forEach(letter => {

            const key = document.createElement("button");

            key.textContent = letter;
            key.classList.add("key");
            key.dataset.key = letter;

            if (letter === "ENTER" || letter === "⌫") {
                key.classList.add("wide");
            }

            key.addEventListener("click", () => {
                handleKey(letter);
                key.blur();
            });

            rowElement.appendChild(key);
        });

        keyboard.appendChild(rowElement);
    });
}


// ========================================
// Handle Player Input
// ========================================

function handleKey(key) {

    if (gameOver) return;

    if (document.getElementById("game-page").hidden) {
        return;
    }

    message.textContent = "";

    if (key === "ENTER") {
        submitGuess();
        return;
    }

    if (key === "⌫" || key === "BACKSPACE") {

        currentGuess = currentGuess.slice(0, -1);
        updateBoard();
        return;
    }

    if (/^[A-Z]$/.test(key) &&
        currentGuess.length < wordLength) {

        currentGuess += key;
        updateBoard();
    }
}


// Physical keyboard support

document.addEventListener("keydown", event => {

    if (event.defaultPrevented) return;

    if (gameOver ||
        document.getElementById("game-page").hidden) {
        return;
    }

    if (event.ctrlKey || event.altKey || event.metaKey) {
        return;
    }

    if (event.target.closest("button, input, textarea, select")) {
        return;
    }

    const key = event.key.toUpperCase();

    if (/^[A-Z]$/.test(key) ||
        key === "ENTER" ||
        key === "BACKSPACE") {

        event.preventDefault();
        handleKey(key);
    }
});


// ========================================
// Update the Guessing Board
// ========================================

function updateBoard() {

    for (let col = 0; col < wordLength; col++) {

        const tile = document.getElementById(
            `tile-${currentRow}-${col}`
        );

        tile.textContent = currentGuess[col] || "";

        tile.classList.toggle(
            "filled",
            Boolean(currentGuess[col])
        );
    }
}


// ========================================
// Submit and Evaluate a Guess
// ========================================


function submitGuess() {

    // Accept valid homophones as alternative answers

    if (currentPuzzle.alternatives &&
        currentPuzzle.alternatives.includes(currentGuess)) {

        gameOver = true;

        message.textContent =
            `Correct pronunciation! ${currentGuess} and ` +
            `${answer} can sound identical in this dialect.`;

        nextButton.hidden = false;

        return;
    }

    if (currentGuess.length !== wordLength) {


        message.textContent =
            `Your guess must contain ${wordLength} letters.`;

        return;
    }

    const guessLetters = currentGuess.split("");
    const remainingLetters = answer.split("");

    const results = Array(wordLength).fill("absent");


    // First pass: correct letters

    for (let i = 0; i < wordLength; i++) {

        if (guessLetters[i] === remainingLetters[i]) {

            results[i] = "correct";
            remainingLetters[i] = null;
        }
    }


    // Second pass: misplaced letters

    for (let i = 0; i < wordLength; i++) {

        if (results[i] === "correct") continue;

        const letterIndex = remainingLetters.indexOf(
            guessLetters[i]
        );

        if (letterIndex !== -1) {

            results[i] = "present";
            remainingLetters[letterIndex] = null;
        }
    }


    // Apply feedback colors

    for (let i = 0; i < wordLength; i++) {

        const tile = document.getElementById(
            `tile-${currentRow}-${i}`
        );

        tile.classList.remove("filled");
        tile.classList.add(results[i]);

        updateKeyboard(guessLetters[i], results[i]);
    }


    // Check for a correct answer

    if (currentGuess === answer) {

        gameOver = true;

        message.textContent =
            "Correct! You've unlocked the next challenge.";

        nextButton.hidden = false;

        return;
    }


    // Move to the next row

    currentRow++;
    currentGuess = "";


    // Check if the player has run out of attempts

    if (currentRow === maxGuesses) {

        gameOver = true;

        message.textContent =
            `The correct word was ${answer}.`;

        nextButton.hidden = false;
    }
}


// ========================================
// Update Keyboard Feedback
// ========================================

function updateKeyboard(letter, result) {

    const key = document.querySelector(
        `.key[data-key="${letter}"]`
    );

    if (!key) return;

    const priority = {
        absent: 1,
        present: 2,
        correct: 3
    };

    const previousResult = key.dataset.result;

    if (previousResult &&
        priority[previousResult] >= priority[result]) {

        return;
    }

    key.classList.remove("correct", "present", "absent");
    key.classList.add(result);

    key.dataset.result = result;
}



// ========================================
// Geographical Challenge
// ========================================

let guessMap;
let revealMap;
let guessMarker;
let playerLocation = null;
let locationSubmitted = false;

const wordStage = document.getElementById("word-stage");
const geographyStage = document.getElementById("geography-stage");
const dialectReveal = document.getElementById("dialect-reveal");

const submitLocation = document.getElementById("submit-location");
const nextReveal = document.getElementById("next-reveal");
const mapMessage = document.getElementById("map-message");


// Update the stage progress indicators

function changeStage(stageNumber, label) {

    for (let i = 1; i <= 3; i++) {

        const stage = document.getElementById(`stage-${i}`);

        stage.classList.remove("active", "completed");

        if (i < stageNumber) {
            stage.classList.add("completed");
        }

        if (i === stageNumber) {
            stage.classList.add("active");
        }
    }

    document.getElementById("stage-label").textContent = label;
}


// Move from the word puzzle to the map

nextButton.addEventListener("click", () => {

    if (typeof L === "undefined") {

        message.textContent =
            "The map could not load. Check your internet connection.";

        return;
    }

    wordStage.hidden = true;
    geographyStage.hidden = false;

    changeStage(2, "STEP 2 OF 3 — GUESS THE REGION");

    document.getElementById("geography-word").textContent =
        `${answer} — ${currentPuzzle.ipa}`;

    createGuessMap();

});


// Create the interactive guessing map

function createGuessMap() {

    guessMap = L.map("guess-map", {
        minZoom: 3,
        maxZoom: 8
    }).setView([39.5, -98.35], 4);

    L.tileLayer(
        "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
        {
            attribution:
                '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        }
    ).addTo(guessMap);

    guessMap.on("click", event => {

        if (locationSubmitted) return;

        playerLocation = event.latlng;

        if (guessMarker) {
            guessMarker.setLatLng(playerLocation);
        } else {
            guessMarker = L.marker(playerLocation)
                .addTo(guessMap);
        }

        mapMessage.textContent =
            "Location selected! You can move your pin.";

        submitLocation.disabled = false;

    });

    guessMap.invalidateSize();
}


// Submit the player's geographical guess

submitLocation.addEventListener("click", () => {

    if (!playerLocation) return;

    locationSubmitted = true;

    submitLocation.hidden = true;
    nextReveal.hidden = false;

    mapMessage.textContent =
        "Guess submitted! Continue to see the region.";

});


// ========================================
// Dialect Reveal
// ========================================

nextReveal.addEventListener("click", () => {

    geographyStage.hidden = true;
    dialectReveal.hidden = false;

    changeStage(3, "STEP 3 OF 3 — DIALECT REVEAL");

    document.getElementById("reveal-word").textContent =
        `${answer} — ${currentPuzzle.ipa}`;

    document.getElementById("region").textContent =
        currentPuzzle.region;

    document.getElementById("dialect-name").textContent =
        currentPuzzle.dialect;

    document.getElementById("linguistic-feature").textContent =
        currentPuzzle.feature;

    document.getElementById("dialect-description").textContent =
        currentPuzzle.description;

    
const sourceElement = document.getElementById("dialect-source");

sourceElement.textContent = currentPuzzle.source;

if (currentPuzzle.sourceUrl) {

    const sourceLink = document.createElement("a");

    sourceLink.href = currentPuzzle.sourceUrl;
    sourceLink.textContent = "Read the original research";
    sourceLink.target = "_blank";
    sourceLink.rel = "noopener noreferrer";
    sourceLink.classList.add("research-link");

    sourceElement.appendChild(document.createElement("br"));
    sourceElement.appendChild(sourceLink);
}

createRevealMap();


    document.getElementById("stage-3")
        .classList.remove("active");

    document.getElementById("stage-3")
        .classList.add("completed");

});


// Display the player's guess and the example region

function createRevealMap() {

    const correctLocation = [
        currentPuzzle.latitude,
        currentPuzzle.longitude
    ];

    revealMap = L.map("map", {
        minZoom: 3,
        maxZoom: 8
    }).setView([39.5, -98.35], 4);

    L.tileLayer(
        "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
        {
            attribution:
                '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        }
    ).addTo(revealMap);


    // Highlight the example dialect region

    const regionCircle = L.circle(correctLocation, {
        color: "#538d4e",
        fillColor: "#538d4e",
        fillOpacity: 0.3,
        radius: currentPuzzle.radius
    }).addTo(revealMap);

    regionCircle.bindPopup(currentPuzzle.region);


    // Display the player's original guess

    const playerMarker = L.marker(playerLocation)
        .addTo(revealMap);

    playerMarker.bindPopup("Your guess");


    // Adjust the map to show both locations

    const bounds = regionCircle.getBounds();

    bounds.extend(playerLocation);

    revealMap.invalidateSize();

    revealMap.fitBounds(bounds, {
        padding: [25, 25],
        maxZoom: 5
    });

}


// Educational Awareness button

document.getElementById("learn-more")
    .addEventListener("click", () => {

        document.querySelector(
            '[data-page="education-page"]'
        ).click();

    });


// Fix map sizing when switching navigation tabs

navButtons.forEach(button => {

    button.addEventListener("click", () => {

        if (button.dataset.page === "game-page") {

            if (guessMap && !geographyStage.hidden) {
                guessMap.invalidateSize();
            }

            if (revealMap && !dialectReveal.hidden) {
                revealMap.invalidateSize();
            }
        }

    });

});



// ========================================
// Interactive IPA Reference Guide
// ========================================

const ipaChart = document.getElementById("ipa-chart");

const ipaDetails = document.getElementById("ipa-details");

const ipaCategories =
    document.querySelectorAll(".ipa-category");


// Display symbols from the selected category

function displayIPA(category) {

    ipaChart.innerHTML = "";

    ipaDetails.hidden = true;

    ipaDatabase[category].forEach(item => {

        const symbolButton =
            document.createElement("button");

        symbolButton.classList.add("ipa-symbol");

        const symbol =
            document.createElement("span");

        symbol.classList.add("symbol-character");

        symbol.textContent = item.symbol;


        const example =
            document.createElement("span");

        example.classList.add("symbol-example");

        example.textContent = item.example;


        symbolButton.appendChild(symbol);

        symbolButton.appendChild(example);


        symbolButton.addEventListener("click", () => {

            document.querySelectorAll(".ipa-symbol")
                .forEach(button => {

                    button.classList.remove("selected");

                });

            symbolButton.classList.add("selected");

            showIPADetails(item);

        });

        ipaChart.appendChild(symbolButton);

    });

}


// Display information about a selected symbol

function showIPADetails(item) {

    ipaDetails.hidden = false;

    document.getElementById("selected-symbol")
        .textContent = item.symbol;

    document.getElementById("selected-classification")
        .textContent = item.classification;

    document.getElementById("selected-example")
        .textContent = `Example: ${item.example}`;

    document.getElementById("selected-description")
        .textContent = item.description;

    ipaDetails.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
    });

}


// Switch between IPA categories

ipaCategories.forEach(button => {

    button.addEventListener("click", () => {

        ipaCategories.forEach(category => {

            category.classList.remove("active");

        });

        button.classList.add("active");

        displayIPA(button.dataset.category);

    });

});


// Quick access to the IPA Guide

document.getElementById("quick-ipa-guide")
    .addEventListener("click", () => {

        document.querySelector(
            '[data-page="ipa-page"]'
        ).click();

    });


// Return to the current puzzle

document.getElementById("return-to-game")
    .addEventListener("click", () => {

        document.querySelector(
            '[data-page="game-page"]'
        ).click();

    });



// ========================================
// Educational Awareness
// ========================================

const mythButtons =
    document.querySelectorAll(".myth-button");


// Evaluate answers to dialect myths

mythButtons.forEach(button => {

    button.addEventListener("click", () => {

        const card = button.closest(".myth-card");

        const feedback =
            card.querySelector(".myth-feedback");

        const explanation =
            card.querySelector(".myth-explanation");

        const options =
            card.querySelectorAll(".myth-button");

        const isCorrect =
            button.dataset.correct === "true";


        // Display feedback

        feedback.hidden = false;
        explanation.hidden = false;

        if (isCorrect) {

            feedback.textContent = "Correct!";
            feedback.classList.add("myth-correct");

            button.classList.add("correct");

        } else {

            feedback.textContent = "Not quite!";
            feedback.classList.add("myth-incorrect");

            button.classList.add("incorrect");

        }


        // Reveal the correct answer

        options.forEach(option => {

            if (option.dataset.correct === "true") {

                option.classList.add("correct");

            }

            option.disabled = true;

        });

    });

});


// Return to the current puzzle

document.getElementById("education-return")
    .addEventListener("click", () => {

        document.querySelector(
            '[data-page="game-page"]'
        ).click();

    });



// ========================================
// Keyboard Stage Navigation
// ========================================

document.addEventListener("keydown", event => {

    if (event.key !== "Enter" || event.repeat) return;

    if (event.ctrlKey || event.altKey || event.metaKey) return;

    if (document.getElementById("game-page").hidden) return;

    if (event.target.closest(
        "button, input, textarea, select, a, .leaflet-container"
    )) return;


    // Advance from the completed word puzzle

    if (!wordStage.hidden &&
        gameOver &&
        !nextButton.hidden) {

        event.preventDefault();

        nextButton.click();

        return;
    }


    // Submit the geographical guess

    if (!geographyStage.hidden &&
        playerLocation &&
        !locationSubmitted) {

        event.preventDefault();

        submitLocation.click();

        return;
    }


    // Advance to the dialect reveal

    if (!geographyStage.hidden &&
        locationSubmitted &&
        !nextReveal.hidden) {

        event.preventDefault();

        nextReveal.click();

    }

}, true);


// ========================================
// Start the Game
// ========================================

createBoard();
createKeyboard();
displayIPA("consonants");

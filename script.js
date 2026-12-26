
// =============================================
// A TINY WORLD OF US 🧿🪄🌷
// COMPLETE JAVASCRIPT
// =============================================


// =============================================
// 1. GET ALL HTML ELEMENTS
// =============================================

const openButton = document.getElementById("openButton");
const nextButton = document.getElementById("nextButton");

const quizPageButton = document.getElementById("quizPageButton");
const quizBackButton = document.getElementById("quizBackButton");
const promisesButton = document.getElementById("promisesButton");

const wishPageButton = document.getElementById("wishPageButton");
const finalButton = document.getElementById("finalButton");

const welcomePage = document.querySelector(".welcome-page");
const secretPage = document.getElementById("secretPage");
const memoriesPage = document.getElementById("memoriesPage");
const quizPage = document.getElementById("quizPage");
const promisesPage = document.getElementById("promisesPage");
const wishJarPage = document.getElementById("wishJarPage");
const finalPage = document.getElementById("finalPage");





const backgroundMusic = document.getElementById("backgroundMusic");


// =============================================
// 2. QUIZ ELEMENTS
// =============================================

const quizOptions = document.querySelectorAll(".quiz-option");
const quizResult = document.getElementById("quizResult");


// =============================================
// 3. WELCOME PAGE TO SECRET LETTER
// =============================================

if (openButton && welcomePage && secretPage) {

    openButton.addEventListener("click", function () {

        welcomePage.style.display = "none";
        secretPage.style.display = "flex";

        // Start background music after user clicks

        if (backgroundMusic) {

            backgroundMusic.play().catch(function (error) {
                console.log("Music could not start:", error);
            });

        }

        window.scrollTo(0, 0);

    });

}




// =============================================
// 4. SECRET LETTER TO MEMORIES GALLERY
// =============================================

if (nextButton && secretPage && memoriesPage) {

    nextButton.addEventListener("click", function () {

        secretPage.style.display = "none";
        memoriesPage.style.display = "block";

        window.scrollTo(0, 0);

    });

}

//back to home page
if (openBackButton && secretPage && welcomePage) {
    openBackButton.addEventListener("click", function () {
        secretPage.style.display = "none";
        welcomePage.style.display = "flex";
        window.scrollTo(0,0);
        })
}






// =============================================
// MEMORIES -> FRIENDSHIP QUIZ
// =============================================

if (quizPageButton && memoriesPage && quizPage) {

    quizPageButton.addEventListener("click", function () {

        memoriesPage.style.display = "none";
        quizPage.style.display = "flex";

        window.scrollTo(0, 0);

    });

}

    




// Quiz -> Memories
if (quizBackButton && quizPage && memoriesPage) {
    quizBackButton.addEventListener("click", function () {
        quizPage.style.display = "none";
        memoriesPage.style.display = "block";
        window.scrollTo(0, 0);
    });
}






// Quiz -> Promises
if (promisesButton && quizPage && promisesPage) {
    promisesButton.addEventListener("click", function () {
        quizPage.style.display = "none";
        promisesPage.style.display = "flex";
        window.scrollTo(0, 0);
    });
}






//promise back button
if (promisesBackButton && promisesPage && quizPage ) {
    promisesBackButton.addEventListener("click", function () {
        promisesPage.style.display = "none";
        quizPage.style.display ="block";
        window.scrollTo(0,0);
    })
}








// Promises -> Wish Jar
if (wishPageButton && promisesPage && wishJarPage) {
    wishPageButton.addEventListener("click", function () {
        promisesPage.style.display = "none";
        wishJarPage.style.display = "flex";
        window.scrollTo(0, 0);
    });
}

// Wish Jar -> Final Surprise
if (finalButton && wishJarPage && finalPage) {
    finalButton.addEventListener("click", function () {
        wishJarPage.style.display = "none";
        finalPage.style.display = "flex";
        window.scrollTo(0, 0);
        startCelebration();
    });
}

// =============================================
// 10. FINAL PAGE CELEBRATION EFFECT
// =============================================

function startCelebration() {

    const effects = document.getElementById("celebrationEffects");

    if (!effects) return;

    const decorations = ["💗", "✨", "🌸", "⭐", "🦋"];

    // Create 30 celebration decorations

    for (let i = 0; i < 30; i++) {

        const item = document.createElement("span");

        item.classList.add("celebration-item");

        item.textContent =
            decorations[
                Math.floor(Math.random() * decorations.length)
            ];

        item.style.left = Math.random() * 100 + "%";

        item.style.animationDelay = Math.random() * 4 + "s";

        item.style.fontSize =
            (15 + Math.random() * 20) + "px";

        effects.appendChild(item);

        item.addEventListener("animationend", function () {
            item.remove();
        });

    }

}


// =============================================
// 11. SECRET ENVELOPE MESSAGE
// =============================================

const openLetterButton = document.getElementById("openLetterButton");
const hiddenMessage = document.getElementById("hiddenMessage");
const envelope = document.getElementById("envelope");

if (openLetterButton && hiddenMessage && envelope) {

    openLetterButton.addEventListener("click", function () {

        hiddenMessage.style.display = "block";

        envelope.textContent = "A SPECIAL MESSAGE FOR BUJJI 💝🧿";

        openLetterButton.textContent = "Your Letter Is Opened 💌";

        openLetterButton.disabled = true;

    });

}


// =============================================
// 12. FLOATING EMOJIS ON EVERY PAGE
// =============================================

const floatingContainer = document.getElementById("floatingEmojis");

const floatingSymbols = [
    "💗",
    "🌸",
    "🦋",
    "✨",
    "🌷",
    "🧿",
    "⭐",
    "💌",
    "🎀"
];


function createFloatingEmoji() {

    if (!floatingContainer) return;

    const emoji = document.createElement("span");

    emoji.classList.add("floating-emoji");

    emoji.textContent =
        floatingSymbols[
            Math.floor(Math.random() * floatingSymbols.length)
        ];

    emoji.style.left = Math.random() * 100 + "%";

    emoji.style.fontSize =
        (16 + Math.random() * 18) + "px";

    const duration = 6 + Math.random() * 5;

    emoji.style.animationDuration = duration + "s";

    floatingContainer.appendChild(emoji);

    // Remove emoji after animation

    setTimeout(function () {
        emoji.remove();
    }, duration * 1000);

}


// Create floating emoji every 900 milliseconds

setInterval(createFloatingEmoji, 900);


// =============================================
// 13. FRIENDSHIP QUIZ
// =============================================

quizOptions.forEach(function (button) {

    button.addEventListener("click", function () {

        if (quizResult) {

            quizResult.textContent =
                "Exactly! Every little moment makes our friendship special! 💗";

        }

        // Disable all options after selection

        quizOptions.forEach(function (option) {
            option.disabled = true;
        });

    });

});


// =============================================
// 14. FRIENDSHIP WISH JAR
// =============================================

const wishButton = document.getElementById("wishButton");
const wishMessage = document.getElementById("wishMessage");

const friendshipWishes = [

    "May your days always be filled with happiness! 🌸",

    "May you achieve every little dream you have! ✨",

    "Never stop believing in yourself! 🦋",

    "May this year bring you beautiful opportunities! 💗",

    "Keep smiling and shining in your own way! 🌷",

    "May our friendship continue to create lovely memories! 🧿",

    "You deserve kindness, peace and success! 🎀",

    "May this year is going to be a colorful like raindbow🌈🧿",

    "May this year you will get love morethan you deserve🪄💝"

];


if (wishButton && wishMessage) {

    wishButton.addEventListener("click", function () {

        const randomIndex = Math.floor(
            Math.random() * friendshipWishes.length
        );

        wishMessage.textContent =
            friendshipWishes[randomIndex];

    });

}



// =============================================
// 15. PAGE NAVIGATION
// =============================================




// Quiz to Promises
if (promisesButton && quizPage && promisesPage) {
    promisesButton.addEventListener("click", function () {
        quizPage.style.display = "none";
        promisesPage.style.display = "flex";
        window.scrollTo(0, 0);
    });
}

// Promises to Wish Jar
if (wishPageButton && promisesPage && wishJarPage) {
    wishPageButton.addEventListener("click", function () {
        promisesPage.style.display = "none";
        wishJarPage.style.display = "flex";
        window.scrollTo(0, 0);
    });
}

// Wish Jar to Final Surprise
if (finalButton && wishJarPage && finalPage) {
    finalButton.addEventListener("click", function () {
        wishJarPage.style.display = "none";
        finalPage.style.display = "flex";
        window.scrollTo(0, 0);

        if (typeof startCelebration === "function") {
            startCelebration();
        }
    });
}
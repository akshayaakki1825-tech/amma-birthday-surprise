
/* =====================================
   1. BIRTHDAY SURPRISE MESSAGE
===================================== */

function showSurprise() {
    const message = document.getElementById("message");
    if (!message) return;

    message.innerHTML =
        "I LOVE YOU AMMA! ❤️🌸 " +
        "May your life always be filled with happiness. " +
        "Happy Birthday! 🎂💗";

    message.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

    launchConfetti();
}


/* =====================================
   2. FALLING FLOWERS AND HEARTS
===================================== */

const heartContainer = document.querySelector(".hearts");

const flowers = ["🌸", "💗", "🌷", "💕", "🌺"];

function createFlower() {
    if (!heartContainer) return;

    const flower = document.createElement("span");

    flower.classList.add("falling");

    flower.textContent =
        flowers[Math.floor(Math.random() * flowers.length)];

    flower.style.left = Math.random() * 100 + "vw";

    flower.style.fontSize =
        Math.random() * 20 + 15 + "px";

    flower.style.animationDuration =
        Math.random() * 3 + 4 + "s";

    heartContainer.appendChild(flower);

    setTimeout(() => flower.remove(), 7000);
}

setInterval(createFlower, 500);


/* =====================================
   3. BLOW THE BIRTHDAY CANDLES
===================================== */

function blowCandles() {
    document.querySelectorAll(".flame").forEach(flame => {
        flame.classList.add("off");
    });

    const wish = document.getElementById("wish");

    if (wish) {
        wish.textContent =
            "Your wish will come true, Amma! ❤️✨";
    }

    launchConfetti();
}


/* =====================================
   4. BACKGROUND BIRTHDAY MUSIC
===================================== */

const song = document.getElementById("birthdaySong");

const musicButton = document.getElementById("musicBtn");

function updateMusicButton(playing) {
    if (!musicButton) return;

    musicButton.classList.toggle("playing", playing);

    musicButton.textContent = playing ? "🎶" : "🎵";
}

async function toggleMusic() {
    if (!song) return;

    if (song.paused) {
        try {
            await song.play();
            updateMusicButton(true);

        } catch (error) {
            console.error("Music playback error:", error);

            alert("Unable to play music. Please check the music file.");
        }

    } else {
        song.pause();
        updateMusicButton(false);
    }
}

if (song) {
    song.addEventListener("play", () => updateMusicButton(true));

    song.addEventListener("pause", () => updateMusicButton(false));

    song.addEventListener("ended", () => updateMusicButton(false));
}


/* =====================================
   5. CONFETTI CELEBRATION
===================================== */

function launchConfetti() {
    const emojis = [
        "💗", "✨", "🎉", "🌸",
        "🎊", "💕", "🌷"
    ];

    for (let i = 0; i < 50; i++) {
        const piece = document.createElement("span");

        piece.textContent =
            emojis[Math.floor(Math.random() * emojis.length)];

        piece.className = "confetti-piece";

        piece.style.left = Math.random() * 100 + "vw";

        piece.style.animationDelay =
            Math.random() * 2 + "s";

        document.body.appendChild(piece);

        setTimeout(() => piece.remove(), 6000);
    }
}


/* =====================================
   6. OPEN WELCOME SCREEN
===================================== */

const openButton = document.getElementById("openSurprise");

const welcomeScreen = document.getElementById("welcomeScreen");

if (openButton && welcomeScreen) {
    openButton.addEventListener("click", async () => {

        welcomeScreen.style.display = "none";

        launchConfetti();

        if (song) {
            try {
                await song.play();
                updateMusicButton(true);

            } catch (error) {
                console.log(
                    "Tap the music button to start the birthday song."
                );
            }
        }
    });
}


/* =====================================
   7. READ BIRTHDAY LETTER
===================================== */

const letterButton = document.getElementById("letterBtn");

const birthdayLetter = document.getElementById("birthdayLetter");

if (letterButton && birthdayLetter) {
    letterButton.addEventListener("click", function () {

        birthdayLetter.hidden = !birthdayLetter.hidden;

        this.textContent = birthdayLetter.hidden
            ? "💌 Read My Letter"
            : "💗 Close Letter";

        if (!birthdayLetter.hidden) {
            launchConfetti();

            birthdayLetter.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });
        }
    });
}


/* =====================================
   8. BIRTHDAY COUNTDOWN
===================================== */

// December 26, 2026

const birthday = new Date(2026, 11, 27, 0, 0, 0);

function updateCountdown() {
    const display = document.getElementById("countdown");

    if (!display) return;

    const remaining = birthday - new Date();

    if (remaining <= 0) {
        display.textContent =
            "Happy Birthday Amma! 🎂❤️";

        return;
    }

    const days = Math.floor(remaining / 86400000);

    const hours = Math.floor(remaining / 3600000) % 24;

    const minutes = Math.floor(remaining / 60000) % 60;

    const seconds = Math.floor(remaining / 1000) % 60;

    display.textContent =
        `${days}d : ${hours}h : ${minutes}m : ${seconds}s`;
}

updateCountdown();

setInterval(updateCountdown, 1000);


/* =====================================
   9. MEMORY PHOTO SLIDESHOW
===================================== */

const memoryPhotos = [
    "./images/photo1.webp",
    "./images/photo2.webp",
    "./images/photo3.webp",
    "./images/photo4.webp",
    "./images/photo5.jpg"
];

let currentPhoto = 0;

function changePhoto(direction) {
    const photo = document.getElementById("memoryPhoto");

    if (!photo || memoryPhotos.length === 0) return;

    currentPhoto =
        (currentPhoto + direction + memoryPhotos.length) %
        memoryPhotos.length;

    photo.src = memoryPhotos[currentPhoto];
}


/* =====================================
   10. SPECIAL GIFT BUTTON
===================================== */

const giftBox = document.getElementById("giftBox");

const giftMessage = document.getElementById("giftMessage");

if (giftBox && giftMessage) {
    giftBox.addEventListener("click", () => {

        giftMessage.hidden = !giftMessage.hidden;

        giftBox.textContent = giftMessage.hidden
            ? "🎁"
            : "💝";

        if (!giftMessage.hidden) {
            launchConfetti();

            giftMessage.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });
        }
    });
}


/* =====================================
   11. ONE LAST SURPRISE
===================================== */

function showFinalMessage() {
    const hiddenMessage =
        document.getElementById("hidden-message");

    if (!hiddenMessage) return;

    hiddenMessage.hidden = !hiddenMessage.hidden;

    if (!hiddenMessage.hidden) {
        launchConfetti();

        hiddenMessage.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    }
}


/* =====================================
   12. INITIAL SETTINGS
===================================== */

document.addEventListener("DOMContentLoaded", () => {

    updateMusicButton(false);

    const gift = document.getElementById("giftMessage");

    const finalMessage =
        document.getElementById("hidden-message");

    if (gift) gift.hidden = true;

    if (finalMessage) finalMessage.hidden = true;

});

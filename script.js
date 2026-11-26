
// =====================================
// PERSONALIZATION
// =====================================

const partnerName = "My Love";
const yourName = "JEEROH";
const startDate = new Date("2025-08-27T00:00:00");

const partnerElement = document.getElementById("partnerName");
const yourNameElement = document.getElementById("yourName");

if (partnerElement) {
    partnerElement.textContent = partnerName;
}

if (yourNameElement) {
    yourNameElement.textContent = yourName;
}

// =====================================
// OPEN OUR LOVE STORY
// =====================================

const openStory = document.getElementById("openStory");
const letter = document.getElementById("letter");

if (openStory && letter) {
    openStory.addEventListener("click", () => {
        letter.scrollIntoView({
            behavior: "smooth"
        });
    });
}

// =====================================
// MONTHSARY COUNTER
// =====================================

function updateCounter() {
    const now = new Date();

    if (now < startDate) return;

    let years = now.getFullYear() - startDate.getFullYear();
    let months = now.getMonth() - startDate.getMonth();
    let days = now.getDate() - startDate.getDate();

    if (days < 0) {
        months--;

        const previousMonth = new Date(
            now.getFullYear(),
            now.getMonth(),
            0
        );

        days += previousMonth.getDate();
    }

    if (months < 0) {
        years--;
        months += 12;
    }

    const yearElement = document.getElementById("years");
    const monthElement = document.getElementById("months");
    const dayElement = document.getElementById("days");

    if (yearElement) yearElement.textContent = years;
    if (monthElement) monthElement.textContent = months;
    if (dayElement) dayElement.textContent = days;
}

updateCounter();
setInterval(updateCounter, 1000);

// =====================================
// SURPRISE BUTTON ❤️
// =====================================

const surpriseBtn = document.getElementById("surpriseBtn");
const surpriseMessage = document.getElementById("surpriseMessage");

if (surpriseBtn && surpriseMessage) {

    surpriseBtn.addEventListener("click", () => {

        surpriseMessage.textContent =
            "I LOVE YOU SO MUCH, MY LOVE! ❤️ You are my happiness, my favorite person, and my forever. No matter what happens, I will always choose you. Happy Monthsary! 💗🌷";

        surpriseMessage.style.display = "block";

        surpriseBtn.textContent = "I LOVE YOU! ❤️";

        surpriseMessage.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    });
}

// =====================================
// BACKGROUND MUSIC 🎵
// =====================================

const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

if (music && musicBtn) {

    musicBtn.addEventListener("click", async () => {

        if (music.paused) {
            try {
                await music.play();
                musicBtn.textContent = "♫ Music: On";
            } catch (error) {
                musicBtn.textContent = "Check music file";
            }
        } else {
            music.pause();
            musicBtn.textContent = "♫ Play Music";
        }

    });
}

// =====================================
// FLOATING HEARTS 💗
// =====================================

function createHeart() {

    const heart = document.createElement("span");

    heart.className = "heart";
    heart.textContent = Math.random() > 0.5 ? "♥" : "♡";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (14 + Math.random() * 18) + "px";
    heart.style.animationDuration = (5 + Math.random() * 5) + "s";

    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 10000);
}

setInterval(createHeart, 800);

// =====================================
// FALLING FLOWERS 🌸🌷
// =====================================

const flowerTypes = ["🌸", "🌷", "🌺", "🌼", "💮"];

function createFlower() {

    const flower = document.createElement("span");

    flower.className = "falling-flower";

    flower.textContent =
        flowerTypes[Math.floor(Math.random() * flowerTypes.length)];

    flower.style.left = Math.random() * 100 + "vw";
    flower.style.fontSize = (18 + Math.random() * 18) + "px";
    flower.style.animationDuration = (5 + Math.random() * 5) + "s";

    document.body.appendChild(flower);

    setTimeout(() => flower.remove(), 10000);
}

setInterval(createFlower, 600);

// =====================================
// OPTIONAL PHOTO UPLOAD
// =====================================

const uploadBtn = document.getElementById("uploadBtn");
const photoUpload = document.getElementById("photoUpload");
const memoryGrid = document.getElementById("memoryGrid");

if (uploadBtn && photoUpload && memoryGrid) {

    uploadBtn.addEventListener("click", () => {
        photoUpload.click();
    });

    photoUpload.addEventListener("change", () => {

        Array.from(photoUpload.files).forEach(file => {

            if (!file.type.startsWith("image/")) return;

            const imageURL = URL.createObjectURL(file);
            const figure = document.createElement("figure");
            const img = document.createElement("img");
            const caption = document.createElement("figcaption");

            img.src = imageURL;
            img.alt = "Our special memory";

            caption.textContent = "Another beautiful memory ❤️";

            figure.appendChild(img);
            figure.appendChild(caption);

            memoryGrid.appendChild(figure);

        });

        photoUpload.value = "";
    });
}

/* OPEN LOVE LETTER ENVELOPE */
const openEnvelope = document.getElementById("openEnvelope");
const letterContent = document.getElementById("letterContent");
const loveEnvelope = document.getElementById("loveEnvelope");

if (openEnvelope && letterContent) {

    // Keep memories hidden when the website loads
    letterContent.classList.remove("show");

    openEnvelope.addEventListener("click", function () {

        letterContent.classList.add("show");

        if (loveEnvelope) {
            loveEnvelope.classList.add("opened");
        }

        openEnvelope.textContent = "Opened with Love ❤️";
        openEnvelope.disabled = true;

        setTimeout(() => {
            letterContent.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }, 400);

    });
}

/* =================================
   HOLOGRAM TULIPS - SCROLL AND ROTATE
================================= */

const holoSection = document.getElementById("hologramSection");
const holoStage = document.getElementById("hologramStage");
const holoBouquet = document.getElementById("hologramBouquet");

if (holoSection && holoStage && holoBouquet) {

    // Reveal when the user reaches the bottom
    const holoObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                holoSection.classList.add("hologram-visible");
            }
        });
    }, { threshold: 0.25 });

    holoObserver.observe(holoSection);

    // Drag or touch to rotate
    let holoDragging = false;
    let holoLastX = 0;
    let holoLastY = 0;
    let holoRotateX = -10;
    let holoRotateY = 0;

    holoStage.addEventListener("pointerdown", (event) => {
        holoDragging = true;
        holoLastX = event.clientX;
        holoLastY = event.clientY;
        holoStage.setPointerCapture(event.pointerId);
    });

    holoStage.addEventListener("pointermove", (event) => {
        if (!holoDragging) return;

        const moveX = event.clientX - holoLastX;
        const moveY = event.clientY - holoLastY;

        holoRotateY += moveX * 0.8;
        holoRotateX -= moveY * 0.5;

        holoRotateX = Math.max(-45, Math.min(45, holoRotateX));

        holoBouquet.style.transform =
            `rotateX(${holoRotateX}deg) rotateY(${holoRotateY}deg)`;

        holoLastX = event.clientX;
        holoLastY = event.clientY;
    });

    function stopHoloDragging() {
        holoDragging = false;
    }

    holoStage.addEventListener("pointerup", stopHoloDragging);
    holoStage.addEventListener("pointercancel", stopHoloDragging);
    holoStage.addEventListener("lostpointercapture", stopHoloDragging);
}

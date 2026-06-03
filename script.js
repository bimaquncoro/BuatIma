/* =========================
   COUNTER HUBUNGAN
========================= */

window.addEventListener("load", () => {

    setTimeout(() => {

        document
            .getElementById("loader")
            .classList.add("loader-hide");

    }, 2500);

});

const startDate = new Date("2023-12-28T00:00:00");

function updateCounter() {

    const now = new Date();

    const diff = now - startDate;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    const hours = Math.floor(diff / (1000 * 60 * 60));

    const minutes = Math.floor(diff / (1000 * 60));

    const seconds = Math.floor(diff / 1000);

    document.getElementById("days").textContent =
        days.toLocaleString();

    document.getElementById("hours").textContent =
        hours.toLocaleString();

    document.getElementById("minutes").textContent =
        minutes.toLocaleString();

    document.getElementById("seconds").textContent =
        seconds.toLocaleString();

}

updateCounter();

setInterval(updateCounter, 1000);

/* =========================
   SURAT DARI HATI
========================= */

const letterText = `Sayang,

Aku tahu hubungan kita berakhir bukan karena kurangnya rasa sayang.

Justru karena egoku yang terlalu besar hingga tanpa sadar sering melukai perasaanmu.

Setelah semuanya berlalu, aku banyak berpikir.

Aku mengingat bagaimana sabarnya kamu menghadapi aku.

Bagaimana kamu selalu mendukung aku.

Bagaimana kamu selalu berusaha memahami aku.

Dan semakin aku mengingat semuanya, semakin aku sadar bahwa aku pernah memiliki seseorang yang begitu berharga.

Aku tidak bisa mengubah masa lalu.

Aku juga tidak bisa meminta kamu melupakan semua luka yang pernah ada.

Tapi aku ingin jujur.

Sampai hari ini aku masih sayang sama kamu.

Aku membuat ini bukan untuk memaksamu kembali.

Aku hanya ingin menyampaikan apa yang selama ini ada di hatiku.

Dan jika suatu hari kamu mau memberikan kesempatan lagi...

Aku ingin memperjuangkan hubungan ini dengan versi diriku yang lebih baik.

💙🩷`;

const typingElement = document.getElementById("typing-text");

let index = 0;

function typeWriter() {

    if (index < letterText.length) {

        typingElement.innerHTML += letterText.charAt(index);

        index++;

        setTimeout(typeWriter, 35);
    }
}

window.addEventListener("load", () => {
    typeWriter();
});

/* =========================
   HATI MENGAMBANG
========================= */

const heartsContainer = document.querySelector(".hearts-container");

function createHeart() {

    const heart = document.createElement("div");

    heart.classList.add("heart");

    heart.innerHTML = "💙";

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize =
        Math.random() * 20 + 15 + "px";

    heart.style.animationDuration =
        Math.random() * 5 + 5 + "s";

    heartsContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 10000);
}

setInterval(createHeart, 600);

/* =========================
   TOMBOL NGGAK KABUR
========================= */

const noBtn = document.getElementById("noBtn");

const messages = [
    "Yakin? 🥺",
    "Serius? 😭",
    "Pikir lagi dong 💙",
    "ihhhhh sayangggg🩷",
    "Sekali aja pencet yang kiri 🥹",
    "Masa nggak sih 😔"
];

let msgIndex = 0;

function moveButton() {

    const maxX = window.innerWidth - 150;
    const maxY = window.innerHeight - 100;

    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;

    noBtn.style.position = "fixed";
    noBtn.style.left = randomX + "px";
    noBtn.style.top = randomY + "px";

    noBtn.innerText = messages[msgIndex];

    msgIndex++;

    if (msgIndex >= messages.length) {
        msgIndex = 0;
    }
}

noBtn.addEventListener("mouseover", moveButton);

noBtn.addEventListener("click", moveButton);

/* =========================
   TOMBOL IYA
========================= */

const yesBtn = document.getElementById("yesBtn");
const popup = document.getElementById("successPopup");

yesBtn.addEventListener("click", () => {

    popup.style.display = "flex";

    launchConfetti();

});

/* =========================
   SCROLL ANIMATION
========================= */

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }

    });

});

const animatedElements = document.querySelectorAll(
    ".photo-card, .reason-card, .letter-box, .counter-item"
);

animatedElements.forEach(el => {

    el.classList.add("hidden");

    observer.observe(el);

});

/* =========================
   CONFETTI
========================= */

const canvas = document.getElementById("confettiCanvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

window.addEventListener("resize", () => {

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

});

let confetti = [];

function launchConfetti() {

    confetti = [];

    for (let i = 0; i < 200; i++) {

        confetti.push({

            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height - canvas.height,

            size: Math.random() * 8 + 4,

            speed: Math.random() * 4 + 2,

            color: [
                "#ff8fc7",
                "#7ec8ff",
                "#ffffff",
                "#4f7cff"
            ][Math.floor(Math.random() * 4)]

        });

    }

    animateConfetti();

}

function animateConfetti() {

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    confetti.forEach(piece => {

        ctx.fillStyle = piece.color;

        ctx.fillRect(
            piece.x,
            piece.y,
            piece.size,
            piece.size
        );

        piece.y += piece.speed;

        if (piece.y > canvas.height) {

            piece.y = -10;

        }

    });

    requestAnimationFrame(
        animateConfetti
    );
}

/* =========================
   SLIDER FOTO
========================= */

const slides =
    document.querySelectorAll(".slide");

let currentSlide = 0;

function showSlide(index) {

    slides.forEach(slide =>
        slide.classList.remove("active")
    );

    slides[index]
        .classList.add("active");

}

document
    .getElementById("nextBtn")
    .addEventListener("click", () => {

        currentSlide++;

        if (currentSlide >= slides.length) {

            currentSlide = 0;

        }

        showSlide(currentSlide);

    });

document
    .getElementById("prevBtn")
    .addEventListener("click", () => {

        currentSlide--;

        if (currentSlide < 0) {

            currentSlide =
                slides.length - 1;

        }

        showSlide(currentSlide);

    });

setInterval(() => {

    currentSlide++;

    if (currentSlide >= slides.length) {

        currentSlide = 0;

    }

    showSlide(currentSlide);

}, 4000);
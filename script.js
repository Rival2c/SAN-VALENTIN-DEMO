const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const welcome = document.getElementById("welcome");
const mainContent = document.getElementById("mainContent");
const music = document.getElementById("bgMusic");

const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");

let currentSlide = 0;
let autoPlay;


noBtn.addEventListener("mouseenter", () => {
    const container = document.getElementById("welcome");

    const maxX = container.clientWidth - noBtn.offsetWidth;
    const maxY = container.clientHeight - noBtn.offsetHeight;

    const x = Math.random() * maxX;
    const y = Math.random() * maxY;

    noBtn.style.position = "absolute";
    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";
});


/* BOTON SI */
yesBtn.addEventListener("click", () => {

    // Confeti
    confetti({
        particleCount: 150,
        spread: 100,
        origin: { y: 0.6 }
    });

    // Mostrar contenido
    welcome.classList.add("hidden");
    mainContent.classList.remove("hidden");

    // Reproducir musica
    music.volume = 0.6;
    music.play();

    startAutoPlay();
});

/* CARRUSEL */
function showSlide(index) {
    if (index >= slides.length) currentSlide = 0;
    else if (index < 0) currentSlide = slides.length - 1;
    else currentSlide = index;

    slides.forEach(slide => slide.classList.remove("active"));
    dots.forEach(dot => dot.classList.remove("active"));

    slides[currentSlide].classList.add("active");
    dots[currentSlide].classList.add("active");
}

function startAutoPlay() {
    autoPlay = setInterval(() => {
        showSlide(currentSlide + 1);
    }, 4000);
}

nextBtn.addEventListener("click", () => {
    showSlide(currentSlide + 1);
});

prevBtn.addEventListener("click", () => {
    showSlide(currentSlide - 1);
});

dots.forEach(dot => {
    dot.addEventListener("click", () => {
        const index = parseInt(dot.getAttribute("data-index"));
        showSlide(index);
    });
});

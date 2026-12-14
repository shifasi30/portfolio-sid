/* =====================================================
   MOBILE NAVBAR
===================================================== */

const menuIcon = document.querySelector(".menu-icon");
const navLinks = document.querySelector(".nav-links");

menuIcon.addEventListener("click", () => {

    navLinks.classList.toggle("active");

    const icon = menuIcon.querySelector("i");

    if (navLinks.classList.contains("active")) {

        icon.classList.remove("fa-bars");
        icon.classList.add("fa-xmark");

    } else {

        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");

    }

});


/* =====================================================
   CLOSE MOBILE MENU AFTER CLICK
===================================================== */

const navItems = document.querySelectorAll(".nav-links a");

navItems.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        const icon = menuIcon.querySelector("i");

        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");

    });

});


/* =====================================================
   TYPING ANIMATION
===================================================== */

const typingElement = document.getElementById("typing");

const words = [
    "Web Developer",
    "Java Programmer",
    "Computer Engineering Student",
    "Aspiring Full Stack Developer"
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;


function typeEffect() {

    const currentWord = words[wordIndex];

    if (isDeleting) {

        typingElement.textContent =
            currentWord.substring(0, charIndex - 1);

        charIndex--;

    } else {

        typingElement.textContent =
            currentWord.substring(0, charIndex + 1);

        charIndex++;

    }


    let speed = isDeleting ? 60 : 100;


    /* When word is completely typed */

    if (!isDeleting && charIndex === currentWord.length) {

        speed = 1500;

        isDeleting = true;

    }


    /* When word is completely deleted */

    else if (isDeleting && charIndex === 0) {

        isDeleting = false;

        wordIndex++;

        if (wordIndex === words.length) {

            wordIndex = 0;

        }

        speed = 400;

    }


    setTimeout(typeEffect, speed);

}

typeEffect();



/* =====================================================
   ACTIVE NAVBAR ON SCROLL
===================================================== */

const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;

        const sectionHeight = section.clientHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {

            current = section.getAttribute("id");

        }

    });


    navItems.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});



/* =====================================================
   BACK TO TOP BUTTON
===================================================== */

const backToTop = document.querySelector(".back-to-top");

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {

        backToTop.style.opacity = "1";
        backToTop.style.pointerEvents = "auto";

    } else {

        backToTop.style.opacity = "0";
        backToTop.style.pointerEvents = "none";

    }

});


/* Initial state */

backToTop.style.opacity = "0";
backToTop.style.pointerEvents = "none";



/* =====================================================
   CONTACT FORM
===================================================== */

const contactForm = document.querySelector(".contact-form");

contactForm.addEventListener("submit", (event) => {

    event.preventDefault();

    alert(
        "Thank you for contacting me! I will get back to you soon."
    );

    contactForm.reset();

});



/* =====================================================
   SCROLL REVEAL
===================================================== */

const revealElements = document.querySelectorAll(
    ".section-title, .about-container, .skill-card, .project-card, .timeline-item, .certificate-card, .contact-container"
);


const revealObserver = new IntersectionObserver(
    (entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

                observer.unobserve(entry.target);

            }

        });

    },
    {
        threshold: 0.15
    }
);


revealElements.forEach(element => {

    element.classList.add("reveal");

    revealObserver.observe(element);

});



/* =====================================================
   PROJECT CATEGORY FILTER
===================================================== */

const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

if (filterButtons.length > 0 && projectCards.length > 0) {
    filterButtons.forEach(button => {
        button.addEventListener("click", () => {
            filterButtons.forEach(btn => btn.classList.remove("active"));
            button.classList.add("active");

            const filterValue = button.getAttribute("data-filter");

            projectCards.forEach(card => {
                const categories = card.getAttribute("data-category") || "";

                if (filterValue === "all" || categories.includes(filterValue)) {
                    card.classList.remove("hide");
                    card.style.opacity = "0";
                    card.style.transform = "scale(0.95)";
                    setTimeout(() => {
                        card.style.opacity = "1";
                        card.style.transform = "scale(1)";
                    }, 50);
                } else {
                    card.classList.add("hide");
                }
            });
        });
    });
}

const canvas = document.getElementById("particleCanvas");
const ctx = canvas.getContext("2d");

const photo = new Image();
photo.src = "image/profile.jpeg";

const PARTICLE_SIZE = 3;
const GAP = 4;

let particles = [];
let photoWidth = 0;
let photoHeight = 0;
let animationStart = performance.now();

function setupParticles() {
    const maxWidth = 400;
    const scale = Math.min(1, maxWidth / photo.naturalWidth);

    photoWidth = Math.round(photo.naturalWidth * scale);
    photoHeight = Math.round(
        photo.naturalHeight * scale
    );

    canvas.width = photoWidth;
    canvas.height = photoHeight;

    const tempCanvas = document.createElement("canvas");
    tempCanvas.width = photoWidth;
    tempCanvas.height = photoHeight;

    const tempCtx = tempCanvas.getContext("2d");
    tempCtx.drawImage(photo, 0, 0, photoWidth, photoHeight);

    const pixels = tempCtx.getImageData(
        0, 0, photoWidth, photoHeight
    ).data;

    particles = [];

    for (let y = 0; y < photoHeight; y += GAP) {
        for (let x = 0; x < photoWidth; x += GAP) {
            const index = (y * photoWidth + x) * 4;

            // Transparent background remains invisible
            if (alpha < 100) continue;

            const color = `rgba(
                ${pixels[index]},
                ${pixels[index + 1]},
                ${pixels[index + 2]},
                ${alpha / 255}
            )`;

            particles.push({
                x,
                y,
                color,
                delay: (y / photoHeight) * 1200,
                randomX: (Math.random() - 0.5) * 180,
                randomY: -80 - Math.random() * 250,
                size: PARTICLE_SIZE
            });
        }
    }

    animationStart = performance.now();
    requestAnimationFrame(animate);
}

function animate(now) {
    const elapsed = (now - animationStart) % 7000;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    /*
      0–2.2 seconds: particles assemble top to bottom
      2.2–4.2 seconds: full photo remains visible
      4.2–5.5 seconds: photo dissolves into particles
      5.5–7 seconds: particles prepare to reassemble
    */

    if (elapsed >= 2200 && elapsed < 4200) {
        // Show the complete original transparent photo
        ctx.drawImage(photo, 0, 0, photoWidth, photoHeight);
    } else {
        particles.forEach(p => {
            let x, y, opacity = 1;

            if (elapsed < 2200) {
                // Assemble from top to bottom
                const progress = Math.max(
                    0,
                    Math.min(1, (elapsed - p.delay) / 800)
                );

                const eased = 1 - Math.pow(1 - progress, 3);

                x = p.x + p.randomX * (1 - eased);
                y = p.y + p.randomY * (1 - eased);

                opacity = progress;
            } else {
                // Dissolve and scatter downward
                const progress = Math.min(
                    1,
                    (elapsed - 4200) / 1300
                );

                x = p.x + p.randomX * progress;
                y = p.y + (80 + Math.random() * 100) * progress;

                opacity = 1 - progress;
            }

            if (opacity <= 0) return;

            ctx.globalAlpha = opacity;
            ctx.fillStyle = p.color;

            ctx.fillRect(
                x,
                y,
                p.size,
                p.size
            );
        });

        ctx.globalAlpha = 1;
    }

    requestAnimationFrame(animate);
}

photo.onload = setupParticles;

photo.onerror = () => {
    console.error(
        "Photo nahi mili. Check karo: image/profile.jpeg"
    );
};

/* ========================================
   LENIS SMOOTH SCROLL
======================================== */

const lenis = new Lenis({
    lerp: 0.075,
    wheelMultiplier: 0.9,
    smoothWheel: true,
    smoothTouch: false
});


function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}

requestAnimationFrame(raf);



/* ========================================
   NAVBAR SCROLL & MOBILE MENU
======================================== */

const navbar = document.getElementById("navbar");
const mobileMenuButton = document.getElementById("mobileMenuButton");
const navLinks = document.getElementById("navLinks");

let lastScroll = 0;
let scrollThreshold = 5;


// Toggle mobile menu

function closeMobileMenu() {
    navbar.classList.remove("menu-open");
    mobileMenuButton.setAttribute("aria-expanded", "false");
    mobileMenuButton.setAttribute("aria-label", "Open navigation menu");
}

mobileMenuButton.addEventListener("click", () => {
    const isOpen = navbar.classList.toggle("menu-open");

    mobileMenuButton.setAttribute("aria-expanded", isOpen);
    mobileMenuButton.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );
});


// Close menu after clicking a navigation link

navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMobileMenu);
});


// Close menu when pressing Escape

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        closeMobileMenu();
    }
});


// Navbar scroll behavior

lenis.on("scroll", ({ scroll }) => {

    const currentScroll = scroll;

    // Close mobile menu when scrolling

    if (Math.abs(currentScroll - lastScroll) > 2) {
        closeMobileMenu();
    }

    // Solid navbar after scrolling

    if (currentScroll > 50) {
        navbar.classList.add("solid");
    } else {
        navbar.classList.remove("solid");
    }

    // Ignore tiny scroll movements

    if (Math.abs(currentScroll - lastScroll) < scrollThreshold) {
        return;
    }

    // Scrolling down

    if (currentScroll > lastScroll && currentScroll > 150) {
        navbar.classList.add("hidden");
    }

    // Scrolling up

    else if (currentScroll < lastScroll) {
        navbar.classList.remove("hidden");
    }

    lastScroll = currentScroll;

});

/* ========================================
   HERO SLIDER
======================================== */

const slides = document.querySelectorAll(".hero-slide");
const dots = document.querySelectorAll(".hero-dot");

let currentSlide = 0;

const slideInterval = 6000;
let autoplay;


/* Change slide */

function showSlide(index) {

    slides.forEach(slide => {
        slide.classList.remove("active");
    });

    dots.forEach(dot => {
        dot.classList.remove("active");
    });

    currentSlide = index;

    slides[currentSlide].classList.add("active");
    dots[currentSlide].classList.add("active");

}


/* Next slide */

function nextSlide() {

    let next = currentSlide + 1;

    if (next >= slides.length) {
        next = 0;
    }

    showSlide(next);

}


/* Autoplay */

function startAutoplay() {

    clearInterval(autoplay);

    autoplay = setInterval(() => {
        nextSlide();
    }, slideInterval);

}


/* Dot navigation */

dots.forEach((dot, index) => {

    dot.addEventListener("click", () => {

        showSlide(index);

        // Restart autoplay
        startAutoplay();

    });

});


/* Initialize */

showSlide(0);
startAutoplay();


/* ========================================
   PLAYER SQUAD TABS
======================================== */

const squadTabs = document.querySelectorAll(".squad-tab");
const playerGrids = document.querySelectorAll(".player-grid");

squadTabs.forEach((tab) => {

    tab.addEventListener("click", () => {

        const category = tab.dataset.category;

        // Remove active tab
        squadTabs.forEach((item) => {
            item.classList.remove("active");
        });

        // Activate selected tab
        tab.classList.add("active");

        // Switch player category
        playerGrids.forEach((grid) => {

            grid.classList.remove("active");

            if (grid.dataset.group === category) {
                grid.classList.add("active");
            }

        });

    });

});


/* ========================================
   IDENTITY PARALLAX
======================================== */

const identitySection = document.querySelector(".identity-section");
const identityBackground = document.querySelector(".identity-background");

if (identitySection && identityBackground) {

    const updateIdentityParallax = () => {

        const rect = identitySection.getBoundingClientRect();

        const sectionHeight = identitySection.offsetHeight;
        const viewportHeight = window.innerHeight;

        if (rect.top < viewportHeight && rect.bottom > 0) {

            const progress =
                (viewportHeight - rect.top) /
                (viewportHeight + sectionHeight);

            const movement = (progress - 0.5) * 180;

            identityBackground.style.transform =
                `translate3d(0, ${movement}px, 0)`;

        }

    };

    lenis.on("scroll", updateIdentityParallax);

    updateIdentityParallax();

}


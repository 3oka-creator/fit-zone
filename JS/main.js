// =========================
// FITZONE MAIN JAVASCRIPT
// =========================

console.log("Welcome to FITZONE!");


// =========================
// 1. SMOOTH SCROLL
// =========================

document.querySelectorAll('a[href^="#"]').forEach(function(link) {

    link.addEventListener("click", function(event) {

        let target = document.querySelector(this.getAttribute("href"));

        if (target) {
            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth"
            });
        }

    });

});


// =========================
// 2. SCROLL REVEAL EFFECT
// =========================

let style = document.createElement("style");

style.textContent = `
    .reveal {
        opacity: 0;
        transform: translateY(35px);
        transition: all 0.8s ease;
    }

    .reveal.show {
        opacity: 1;
        transform: translateY(0);
    }
`;

document.head.appendChild(style);

let revealElements = document.querySelectorAll(
    ".feature-card, .about-content, .about-image, .cta"
);

revealElements.forEach(function(element) {
    element.classList.add("reveal");
});

if ("IntersectionObserver" in window) {

    let observer = new IntersectionObserver(function(entries) {

        entries.forEach(function(entry) {

            if (entry.isIntersecting) {
                entry.target.classList.add("show");
                observer.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.15
    });

    revealElements.forEach(function(element) {
        observer.observe(element);
    });

} else {

    revealElements.forEach(function(element) {
        element.classList.add("show");
    });

}


// =========================
// 3. DYNAMIC COPYRIGHT YEAR
// =========================

let copyright = document.querySelector(".copyright");

if (copyright) {

    copyright.textContent =
        "© " + new Date().getFullYear() +
        " FITZONE. All Rights Reserved.";

}
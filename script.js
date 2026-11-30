```javascript
/* =========================
   DARK / LIGHT MODE
========================= */

const themeButton = document.getElementById("themeButton");

themeButton.addEventListener("click", function () {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {

        themeButton.textContent = "☀️";

        localStorage.setItem("theme", "dark");

    } else {

        themeButton.textContent = "🌙";

        localStorage.setItem("theme", "light");

    }

});


/* Simpan mode ketika halaman dibuka */

if (localStorage.getItem("theme") === "dark") {

    document.body.classList.add("dark");

    themeButton.textContent = "☀️";

}


/* =========================
   MOBILE MENU
========================= */

const menuButton = document.getElementById("menuButton");

const navMenu = document.getElementById("navMenu");


menuButton.addEventListener("click", function () {

    navMenu.classList.toggle("active");

});


/* Tutup menu setelah memilih link */

document.querySelectorAll(".nav-menu a").forEach(function(link) {

    link.addEventListener("click", function() {

        navMenu.classList.remove("active");

    });

});


/* =========================
   TYPING EFFECT
========================= */

const typingElement =
    document.getElementById("typing");


const texts = [

    "Mahasiswa Teknik Informatika",
    "Web Enthusiast",
    "Team Player",
    "Creative Learner"

];


let textIndex = 0;

let charIndex = 0;

let deleting = false;


function typingEffect() {

    const currentText = texts[textIndex];


    if (!deleting) {

        typingElement.textContent =
            currentText.substring(0, charIndex + 1);

        charIndex++;


        if (charIndex === currentText.length) {

            deleting = true;

            setTimeout(typingEffect, 1800);

            return;

        }

    } else {

        typingElement.textContent =
            currentText.substring(0, charIndex - 1);

        charIndex--;


        if (charIndex === 0) {

            deleting = false;

            textIndex++;

            if (textIndex === texts.length) {

                textIndex = 0;

            }

        }

    }


    setTimeout(
        typingEffect,
        deleting ? 50 : 100
    );

}


typingEffect();


/* =========================
   SCROLL ANIMATION
========================= */

const revealElements =
    document.querySelectorAll(".reveal");


function revealOnScroll() {

    revealElements.forEach(function(element) {

        const windowHeight =
            window.innerHeight;

        const elementTop =
            element.getBoundingClientRect().top;

        if (elementTop < windowHeight - 100) {

            element.classList.add("active");

        }

    });

}


window.addEventListener(
    "scroll",
    revealOnScroll
);


revealOnScroll();


/* =========================
   SKILL PROGRESS
========================= */

const progressBars =
    document.querySelectorAll(".progress-bar");


let skillsAnimated = false;


function animateSkills() {

    const skillsSection =
        document.getElementById("skills");

    const sectionTop =
        skillsSection.getBoundingClientRect().top;


    if (
        sectionTop <
        window.innerHeight - 100
        &&
        !skillsAnimated
    ) {

        progressBars.forEach(function(bar) {

            const width =
                bar.getAttribute("data-width");

            bar.style.width = width;

        });

        skillsAnimated = true;

    }

}


window.addEventListener(
    "scroll",
    animateSkills
);


/* =========================
   BACK TO TOP
========================= */

const topButton =
    document.getElementById("topButton");


window.addEventListener("scroll", function() {

    if (window.scrollY > 500) {

        topButton.classList.add("show");

    } else {

        topButton.classList.remove("show");

    }

});


topButton.addEventListener("click", function() {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});


/* =========================
   FOOTER YEAR
========================= */

const year =
    document.getElementById("year");

year.textContent =
    new Date().getFullYear();
```
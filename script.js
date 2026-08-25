/* =====================================================
   MOBILE MENU
===================================================== */

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {

    navMenu.classList.toggle("active");

    menuToggle.classList.toggle("active");

});


/* =====================================================
   CLOSE MOBILE MENU AFTER CLICK
===================================================== */

const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navMenu.classList.remove("active");

        menuToggle.classList.remove("active");

    });

});


/* =====================================================
   DARK / LIGHT MODE
===================================================== */

const themeToggle =
    document.getElementById("themeToggle");

const themeIcon =
    themeToggle.querySelector("i");


/* Load Saved Theme */

const savedTheme =
    localStorage.getItem("portfolioTheme");

if (savedTheme === "light") {

    document.body.classList.add("light-theme");

    themeIcon.classList.remove("fa-moon");

    themeIcon.classList.add("fa-sun");

}


/* Theme Toggle */

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("light-theme");

    const isLight =
        document.body.classList.contains("light-theme");


    if (isLight) {

        themeIcon.classList.remove("fa-moon");

        themeIcon.classList.add("fa-sun");

        localStorage.setItem(
            "portfolioTheme",
            "light"
        );

    } else {

        themeIcon.classList.remove("fa-sun");

        themeIcon.classList.add("fa-moon");

        localStorage.setItem(
            "portfolioTheme",
            "dark"
        );

    }

});


/* =====================================================
   ACTIVE NAV LINK
===================================================== */

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.forEach(item => {
            item.classList.remove("active");
        });

        link.classList.add("active");

    });

});


/* =====================================================
   3D CARD MOUSE TILT
===================================================== */

const developerCard =
    document.getElementById("developerCard");

const heroVisual =
    document.querySelector(".hero-visual");


heroVisual.addEventListener("mousemove", (event) => {

    /*
       Disable strong tilt on small screens
    */

    if (window.innerWidth <= 900) {
        return;
    }

    const rect =
        heroVisual.getBoundingClientRect();

    const x =
        event.clientX - rect.left;

    const y =
        event.clientY - rect.top;

    const centerX =
        rect.width / 2;

    const centerY =
        rect.height / 2;

    const rotateX =
        ((y - centerY) / centerY) * -6;

    const rotateY =
        ((x - centerX) / centerX) * 8;

    developerCard.style.transform =
        `rotateX(${rotateX}deg)
         rotateY(${rotateY}deg)
         translateY(-5px)`;

});


heroVisual.addEventListener("mouseleave", () => {

    developerCard.style.transform =
        "rotateY(-8deg) rotateX(5deg)";

});


/* =====================================================
   SMOOTH SCROLL
===================================================== */

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function (event) {

        const target =
            document.querySelector(
                this.getAttribute("href")
            );

        if (!target) {
            return;
        }

        event.preventDefault();

        target.scrollIntoView({
            behavior: "smooth"
        });

    });

});
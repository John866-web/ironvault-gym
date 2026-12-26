
/* =========================================
   IRONVAULT FITNESS
   MAIN JAVASCRIPT
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    // 1. MOBILE NAVIGATION

    const menuToggle = document.getElementById("menuToggle");
    const mainNav = document.getElementById("mainNav");

    if (menuToggle && mainNav) {

        menuToggle.addEventListener("click", () => {

            mainNav.classList.toggle("active");

            const icon = menuToggle.querySelector("i");

            if (mainNav.classList.contains("active")) {
                icon.classList.replace("fa-bars", "fa-xmark");
            } else {
                icon.classList.replace("fa-xmark", "fa-bars");
            }

        });

        // Close menu after clicking a navigation link

        mainNav.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {

                mainNav.classList.remove("active");

                const icon = menuToggle.querySelector("i");

                if (icon) {
                    icon.classList.replace("fa-xmark", "fa-bars");
                }

            });

        });

    }


    // 2. SCROLL REVEAL ANIMATION

    const revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver((entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("active");

                    observer.unobserve(entry.target);

                }

            });

        }, {
            threshold: 0.12
        });

        revealElements.forEach(element => {
            observer.observe(element);
        });

    } else {

        revealElements.forEach(element => {
            element.classList.add("active");
        });

    }


    // 3. NAVBAR SCROLL EFFECT

    const header = document.querySelector(".header");

    function updateHeader() {

        if (!header) return;

        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }

    }

    window.addEventListener("scroll", updateHeader, {
        passive: true
    });

    updateHeader();


    // 4. CURRENT YEAR

    const yearElement = document.getElementById("year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }


    // 5. PRICING PLAN SELECTION

    const planButtons = document.querySelectorAll("[data-plan]");
    const planSelect = document.getElementById("plan");

    planButtons.forEach(button => {

        button.addEventListener("click", () => {

            const selectedPlan = button.dataset.plan;

            if (planSelect) {
                planSelect.value = selectedPlan + " membership";
            }

        });

    });


    // 6. BACK TO TOP

    const backTop = document.querySelector(".back-top");

    if (backTop) {

        backTop.addEventListener("click", () => {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    }


    // 7. ACTIVE NAVIGATION LINK

    const sections = document.querySelectorAll("main section[id]");
    const navLinks = document.querySelectorAll("#mainNav a[href^='#']");

    if ("IntersectionObserver" in window) {

        const sectionObserver = new IntersectionObserver(entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    navLinks.forEach(link => {

                        link.classList.toggle(
                            "nav-active",
                            link.getAttribute("href") === "#" + entry.target.id
                        );

                    });

                }

            });

        }, {
            rootMargin: "-30% 0px -60% 0px"
        });

        sections.forEach(section => {
            sectionObserver.observe(section);
        });

    }


    console.log("IRONVAULT FITNESS website initialized successfully.");

});

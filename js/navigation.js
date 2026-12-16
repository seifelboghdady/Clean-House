/* ==========================================================================
   Clean House - Navigation & Smooth Scroll Module
   ========================================================================== */

function initNavigation() {
    const header = document.getElementById("header");
    const menuToggle = document.getElementById("menu-toggle");
    const mainNav = document.getElementById("main-nav");
    const navLinks = document.querySelectorAll(".nav-link");
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    const sections = document.querySelectorAll("main section[id]");

    function setMenuState(isOpen) {
        if (!menuToggle || !mainNav) {
            return;
        }

        mainNav.classList.toggle("is-open", isOpen);
        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.setAttribute("aria-label", isOpen ? "إغلاق القائمة" : "فتح القائمة");
    }

    function toggleMenu() {
        if (!mainNav) {
            return;
        }

        const isCurrentlyOpen = mainNav.classList.contains("is-open");
        setMenuState(!isCurrentlyOpen);
    }

    function scrollToSection(targetId) {
        const targetElement = document.querySelector(targetId);
        if (!targetElement) {
            return;
        }

        const headerHeight = header ? header.offsetHeight : 0;
        const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - headerHeight;
        const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        window.scrollTo({
            top: Math.max(0, targetPosition),
            behavior: prefersReducedMotion ? "auto" : "smooth"
        });
    }

    function updateActiveNavLink() {
        if (!sections.length || !navLinks.length) {
            return;
        }

        const headerHeight = header ? header.offsetHeight : 0;
        const scrollMarker = window.scrollY + headerHeight + 120;
        let currentSectionId = sections[0].getAttribute("id");

        sections.forEach(function (section) {
            const sectionTop = section.offsetTop;
            const sectionBottom = sectionTop + section.offsetHeight;

            if (scrollMarker >= sectionTop && scrollMarker < sectionBottom) {
                currentSectionId = section.getAttribute("id");
            }
        });

        navLinks.forEach(function (link) {
            const isMatch = link.getAttribute("href") === "#" + currentSectionId;
            link.classList.toggle("active", isMatch);
        });
    }

    function updateHeaderScrollState() {
        if (!header) {
            return;
        }

        header.classList.toggle("is-scrolled", window.scrollY > 10);
    }

    if (menuToggle) {
        menuToggle.addEventListener("click", function (event) {
            event.stopPropagation();
            toggleMenu();
        });
    }

    anchorLinks.forEach(function (link) {
        link.addEventListener("click", function (event) {
            const href = link.getAttribute("href");
            if (!href || href === "#") {
                return;
            }

            if (document.querySelector(href)) {
                event.preventDefault();
                scrollToSection(href);
                setMenuState(false);
            }
        });
    });

    document.addEventListener("click", function (event) {
        if (!mainNav || !menuToggle || !mainNav.classList.contains("is-open")) {
            return;
        }

        const clickedInsideNav = mainNav.contains(event.target);
        const clickedToggle = menuToggle.contains(event.target);

        if (!clickedInsideNav && !clickedToggle) {
            setMenuState(false);
        }
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && mainNav && mainNav.classList.contains("is-open")) {
            setMenuState(false);
            if (menuToggle) {
                menuToggle.focus();
            }
        }
    });

    window.addEventListener("resize", function () {
        if (window.innerWidth > 900) {
            setMenuState(false);
        }
    });

    window.addEventListener("scroll", function () {
        updateHeaderScrollState();
        updateActiveNavLink();
    }, { passive: true });

    updateHeaderScrollState();
    updateActiveNavLink();
}
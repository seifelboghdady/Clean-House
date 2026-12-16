/* ==========================================================================
   Clean House - Main Entry Point
   ========================================================================== */

document.addEventListener("DOMContentLoaded", function () {
    if (typeof initNavigation === "function") {
        initNavigation();
    }

    if (typeof initInteractions === "function") {
        initInteractions();
    }
});
const links = document.querySelectorAll("[data-section]");
const pages = document.querySelectorAll(".page");
const navbarLinks = document.querySelectorAll(".navbar [data-section]");

let currentPage = document.querySelector(".page.active");
let animationRunning = false;

function showSection(sectionId) {
    const targetPage = document.getElementById(sectionId);

    if (!targetPage || targetPage === currentPage || animationRunning) {
        return;
    }

    animationRunning = true;

    currentPage.classList.remove("active");
    currentPage.classList.add("exit-left");

    targetPage.classList.remove("exit-left");
    targetPage.classList.add("active");

    navbarLinks.forEach((link) => {
        link.classList.toggle(
            "active",
            link.dataset.section === sectionId
        );
    });

    const previousPage = currentPage;
    currentPage = targetPage;

    history.replaceState(null, "", `#${sectionId}`);

    window.setTimeout(() => {
        previousPage.classList.remove("exit-left");
        animationRunning = false;
    }, 700);
}

links.forEach((link) => {
    link.addEventListener("click", (event) => {
        event.preventDefault();
        showSection(link.dataset.section);
    });
});

const initialSection = window.location.hash.replace("#", "");

if (initialSection && document.getElementById(initialSection)) {
    const initialPage = document.getElementById(initialSection);

    pages.forEach((page) => page.classList.remove("active"));
    initialPage.classList.add("active");
    currentPage = initialPage;

    navbarLinks.forEach((link) => {
        link.classList.toggle(
            "active",
            link.dataset.section === initialSection
        );
    });
}


if (typeof AOS !== "undefined") {
    AOS.init({
        duration: 700,
        once: true
    });
}


const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});


navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
});

const projectModal = document.getElementById("projectModal");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");
const closeModalBtn = document.getElementById("closeModal");
const projectCards = document.querySelectorAll(".project-card");

projectCards.forEach((card) => {
    card.addEventListener("click", () => {
        modalTitle.textContent = card.dataset.title;
        modalDesc.textContent = card.dataset.desc;
        projectModal.classList.remove("hidden");
    });
});

closeModalBtn.addEventListener("click", () => {
    projectModal.classList.add("hidden");
});

projectModal.addEventListener("click", (event) => {
    if (event.target === projectModal) {
        projectModal.classList.add("hidden");
    }
});

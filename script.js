const menuButton = document.querySelector("#menu-toggle");
const navLinks = document.querySelector("#nav-links");

menuButton.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.textContent = isOpen ? "✕" : "☰";
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.textContent = "☰";
  });
});

document.querySelector("#year").textContent = new Date().getFullYear();

document.querySelectorAll(".project-card[data-project-url]").forEach((card) => {
  const openProject = () =>
    window.open(card.dataset.projectUrl, "_blank", "noopener,noreferrer");
  card.addEventListener("click", (event) => {
    if (event.target.closest("a")) return;
    openProject();
  });
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openProject();
    }
  });
});

// Give each name character an individual, reversible hover response.
document.querySelectorAll(".name-first, .name-last").forEach((word) => {
  const text =
    word.getAttribute("aria-label") ||
    word.textContent.trim().replace(/\s+/g, "");
  word.textContent = "";
  [...text].forEach((character) => {
    const letter = document.createElement("span");
    letter.className = "name-letter";
    letter.textContent = character;
    word.append(letter);
  });
  if (word.classList.contains("name-last")) {
    const period = document.createElement("span");
    period.className = "name-period";
    period.textContent = ".";
    word.append(period);
  }
});

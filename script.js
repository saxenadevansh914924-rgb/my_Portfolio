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

const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();

// Show six projects first, with the rest available on demand.
const projectCards = document.querySelectorAll(".project-grid .project-card");
const projectsToggle = document.querySelector("#projects-toggle");
const extraProjects = [...projectCards].slice(6);
if (projectsToggle && extraProjects.length) {
  extraProjects.forEach((card) => {
    card.hidden = true;
  });
  projectsToggle.hidden = false;
  projectsToggle.addEventListener("click", () => {
    const expanded = projectsToggle.getAttribute("aria-expanded") === "true";
    projectsToggle.setAttribute("aria-expanded", String(!expanded));
    extraProjects.forEach((card) => {
      card.hidden = expanded;
    });
    projectsToggle.innerHTML = expanded
      ? 'Explore more <span aria-hidden="true">↓</span>'
      : 'Show less <span aria-hidden="true">↑</span>';
  });
}

// Keep the cube spinning and let pointer or touch dragging rotate it directly.
const cube = document.querySelector(".glass-cube");
const cubeInner = cube?.querySelector(".cube-inner");
if (cube && cubeInner) {
  let targetX = 0;
  let targetY = 0;
  let rotationX = 0;
  let rotationY = 0;
  let dragging = false;
  let lastX = 0;
  let lastY = 0;
  let frame = null;

  const animateCube = () => {
    rotationX += (targetX - rotationX) * 0.16;
    rotationY += (targetY - rotationY) * 0.16;
    cubeInner.style.transform = `rotateX(${rotationX}deg) rotateY(${rotationY}deg)`;
    if (Math.abs(targetX - rotationX) + Math.abs(targetY - rotationY) > 0.02) {
      frame = requestAnimationFrame(animateCube);
    } else {
      rotationX = targetX;
      rotationY = targetY;
      cubeInner.style.transform = `rotateX(${rotationX}deg) rotateY(${rotationY}deg)`;
      frame = null;
    }
  };

  cube.addEventListener("pointerdown", (event) => {
    dragging = true;
    lastX = event.clientX;
    lastY = event.clientY;
    cube.classList.add("is-dragging");
    cube.setPointerCapture(event.pointerId);
  });

  cube.addEventListener("pointermove", (event) => {
    if (!dragging) return;
    targetY += (event.clientX - lastX) * 0.8;
    targetX -= (event.clientY - lastY) * 0.8;
    lastX = event.clientX;
    lastY = event.clientY;
    if (frame === null) frame = requestAnimationFrame(animateCube);
  });

  const stopDragging = () => {
    dragging = false;
    cube.classList.remove("is-dragging");
  };

  cube.addEventListener("pointerup", stopDragging);
  cube.addEventListener("pointercancel", stopDragging);
  requestAnimationFrame(animateCube);
}

// Make the About ID card draggable with a soft 3D tilt on mouse and touch.
const idCard = document.querySelector(".id-card");
const cardStage = idCard?.closest(".portrait-card");
if (idCard && cardStage) {
  let dragging = false;
  let lastX = 0;
  let lastY = 0;
  let targetRotateX = 0;
  let targetRotateY = 0;
  let rotateX = 0;
  let rotateY = 0;
  let frame = null;

  const animateCard = () => {
    rotateX += (targetRotateX - rotateX) * 0.18;
    rotateY += (targetRotateY - rotateY) * 0.18;
    idCard.style.transform = `translate(-50%, -50%) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    if (Math.abs(targetRotateX - rotateX) + Math.abs(targetRotateY - rotateY) > 0.02) {
      frame = requestAnimationFrame(animateCard);
    } else {
      rotateX = targetRotateX;
      rotateY = targetRotateY;
      idCard.style.transform = `translate(-50%, -50%) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
      frame = null;
    }
  };

  idCard.addEventListener("pointerdown", (event) => {
    if (event.button !== 0) return;
    event.preventDefault();
    dragging = true;
    lastX = event.clientX;
    lastY = event.clientY;
    idCard.classList.add("is-dragging");
    idCard.setPointerCapture(event.pointerId);
  });

  idCard.addEventListener("pointermove", (event) => {
    if (!dragging) return;
    const stage = cardStage.getBoundingClientRect();
    const halfWidth = idCard.offsetWidth / 2;
    const halfHeight = idCard.offsetHeight / 2;
    const x = Math.max(halfWidth, Math.min(stage.width - halfWidth, event.clientX - stage.left));
    const y = Math.max(halfHeight, Math.min(stage.height - halfHeight, event.clientY - stage.top));
    const deltaX = event.clientX - lastX;
    const deltaY = event.clientY - lastY;
    idCard.style.left = `${x}px`;
    idCard.style.top = `${y}px`;
    targetRotateY = Math.max(-16, Math.min(16, deltaX * 0.45));
    targetRotateX = Math.max(-16, Math.min(16, -deltaY * 0.45));
    lastX = event.clientX;
    lastY = event.clientY;
    if (frame === null) frame = requestAnimationFrame(animateCard);
  });

  const releaseCard = () => {
    dragging = false;
    targetRotateX = 0;
    targetRotateY = 0;
    idCard.classList.remove("is-dragging");
    if (frame === null) frame = requestAnimationFrame(animateCard);
  };

  idCard.addEventListener("pointerup", releaseCard);
  idCard.addEventListener("pointercancel", releaseCard);
}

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

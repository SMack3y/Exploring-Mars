
// MOBILE NAVIGATION
const menuButton = document.getElementById("menu-toggle");
const navigation = document.getElementById("main-nav");

menuButton.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("open");

  menuButton.setAttribute("aria-expanded", isOpen);
  menuButton.setAttribute(
    "aria-label",
    isOpen ? "Close navigation menu" : "Open navigation menu"
  );
});

const navigationLinks = navigation.querySelectorAll("a");

navigationLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation menu");
  });
});

// SCROLL REVEAL ANIMATIONS
const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12
  });

  revealElements.forEach((element) => {
    revealObserver.observe(element);
  });
} else {
  revealElements.forEach((element) => {
    element.classList.add("visible");
  });
}

// RANDOM MARS FACT GENERATOR
const marsFacts = [
  "Mars has the largest volcano in our solar system, Olympus Mons.",
  "A year on Mars lasts 687 Earth days.",
  "Mars has two moons called Phobos and Deimos.",
  "Mars is often called the Red Planet because of iron-rich dust.",
  "Mars has giant valleys, ancient river channels, and huge craters.",
  "Sunsets on Mars can appear bluish near the Sun.",
  "Mars has seasons, just like Earth.",
  "The atmosphere on Mars is much thinner than Earth's."
];

const factButton = document.getElementById("fact-button");
const randomFact = document.getElementById("random-fact");

factButton.addEventListener("click", () => {
  const currentFact = randomFact.textContent;
  let newFact;

  do {
    newFact = marsFacts[
      Math.floor(Math.random() * marsFacts.length)
    ];
  } while (newFact === currentFact);

  randomFact.classList.add("fact-changing");

  setTimeout(() => {
    randomFact.textContent = newFact;
    randomFact.classList.remove("fact-changing");
  }, 200);
});

// SCROLL PROGRESS BAR
const progressBar = document.getElementById("scroll-progress");

function updateScrollProgress() {
  const scrollableHeight =
    document.documentElement.scrollHeight - window.innerHeight;

  const progress = scrollableHeight > 0
    ? (window.scrollY / scrollableHeight) * 100
    : 0;

  progressBar.style.width = `${progress}%`;
}

window.addEventListener("scroll", updateScrollProgress);
updateScrollProgress();

// BACK TO TOP BUTTON
const backToTop = document.getElementById("back-to-top");

window.addEventListener("scroll", () => {
  if (window.scrollY > 400) {
    backToTop.classList.add("visible");
  } else {
    backToTop.classList.remove("visible");
  }
});

backToTop.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

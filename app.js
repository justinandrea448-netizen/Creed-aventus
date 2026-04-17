const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");
const bottleStage = document.getElementById("bottleStage");
const sections = Array.from(document.querySelectorAll("main section[id]"));
const navAnchors = Array.from(document.querySelectorAll(".nav-links a[href^='#']"));
const revealItems = Array.from(document.querySelectorAll("[data-reveal]"));

navToggle?.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
  document.body.classList.toggle("menu-open", isOpen);
});

navAnchors.forEach((anchor) => {
  anchor.addEventListener("click", () => {
    navLinks.classList.remove("is-open");
    navToggle?.setAttribute("aria-expanded", "false");
    document.body.classList.remove("menu-open");
  });
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.18,
    rootMargin: "0px 0px -40px 0px",
  }
);

revealItems.forEach((item) => {
  revealObserver.observe(item);
});

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }

      const sectionId = entry.target.getAttribute("id");
      navAnchors.forEach((anchor) => {
        const href = anchor.getAttribute("href");
        anchor.classList.toggle("active", href === `#${sectionId}`);
      });
    });
  },
  {
    threshold: 0.45,
  }
);

sections.forEach((section) => {
  sectionObserver.observe(section);
});

window.addEventListener("mousemove", (event) => {
  if (!bottleStage || window.innerWidth < 980) {
    return;
  }

  const x = (event.clientX / window.innerWidth - 0.5) * 16;
  const y = (event.clientY / window.innerHeight - 0.5) * -16;
  bottleStage.style.transform = `translate3d(${x}px, ${y}px, 0) rotateX(${y * 0.18}deg) rotateY(${x * 0.2}deg)`;
});

window.addEventListener("mouseleave", () => {
  if (!bottleStage) {
    return;
  }

  bottleStage.style.transform = "";
});

document.addEventListener("DOMContentLoaded", () => {
  const coverScreen = document.getElementById("cover-screen");
  const openBtn = document.getElementById("open-btn");
  const invitationContent = document.getElementById("invitation-content");
  const backToTopBtn = document.getElementById("back-to-top");
  const petalsContainer = document.getElementById("petals-container");

  // 1. Open Invitation Button
  openBtn.addEventListener("click", () => {
    coverScreen.classList.add("opened");
    document.body.classList.remove("locked");
    invitationContent.classList.remove("hidden");

    // Start observing sections for scroll reveal
    initScrollReveal();

    // Burst of petals when opened
    for (let i = 0; i < 18; i++) {
      setTimeout(createPetal, i * 120);
    }
  });

  // 2. Scroll Reveal (one section after another)
  function initScrollReveal() {
    const sections = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    sections.forEach((sec) => observer.observe(sec));
  }

  // 3. Back to Top Button
  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // 4. Photo Gallery Lightbox
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxClose = document.getElementById("lightbox-close");
  const galleryImages = document.querySelectorAll(".gallery-img");

  galleryImages.forEach((img) => {
    img.addEventListener("click", () => {
      lightboxImg.src = img.src;
      lightbox.classList.remove("hidden");
    });
  });

  lightboxClose.addEventListener("click", () => {
    lightbox.classList.add("hidden");
  });

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) {
      lightbox.classList.add("hidden");
    }
  });

  // 5. Gentle Falling Petals
  function createPetal() {
    const petal = document.createElement("span");
    petal.classList.add("petal");
    petal.style.left = Math.random() * 100 + "vw";
    petal.style.animationDuration = 5 + Math.random() * 5 + "s";
    petal.style.transform = `scale(${0.7 + Math.random() * 0.7})`;
    petalsContainer.appendChild(petal);

    setTimeout(() => petal.remove(), 10000);
  }

  // Ambient petals every 1.2 seconds
  setInterval(createPetal, 1200);
});
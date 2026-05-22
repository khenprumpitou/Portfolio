// Simple nav toggle and contact form handler
window.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("nav-toggle");
  const nav = document.getElementById("nav");
  const navLinks = document.querySelectorAll(".nav a");

  // Toggle mobile nav
  btn.addEventListener("click", () => {
    nav.style.display = nav.style.display === "block" ? "" : "block";
  });

  // Smooth scroll for nav links
  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const target = document.querySelector(link.getAttribute("href"));
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      if (window.innerWidth < 520) nav.style.display = "";
    });
  });

  // Contact form handler (demo)
  const form = document.getElementById("contact-form");
  const result = document.getElementById("contact-result");
  if (form && result) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const name = data.get("name").trim();
      const email = data.get("email").trim();
      const message = data.get("message").trim();
      if (!name || !email || !message) {
        result.hidden = false;
        result.textContent = "Please fill all fields.";
        result.style.background = "#fff4e5";
        result.style.color = "#7a4a00";
        return;
      }

      // Simulate sending (replace with real endpoint later)
      try {
        await new Promise((r) => setTimeout(r, 700));
        result.hidden = false;
        result.textContent = `Thanks ${name}, I received your message and will reply soon.`;
        result.style.background = "#e6ffed";
        result.style.color = "#0a6b2d";
        form.reset();
      } catch (err) {
        result.hidden = false;
        result.textContent =
          "Sorry — something went wrong. Please try again later.";
        result.style.background = "#ffe6e6";
        result.style.color = "#7a1111";
      }
    });
  }

  // Simple slider / carousel
  const slider = document.querySelector(".slider");
  if (slider) {
    const slides = slider.querySelectorAll(".slide");
    const prev = slider.querySelector(".slider-btn.prev");
    const next = slider.querySelector(".slider-btn.next");
    const dots = slider.querySelectorAll(".dot");
    let current = 0;
    let timer = null;

    const show = (n) => {
      slides.forEach((s, i) => {
        const isActive = i === n;
        s.classList.toggle("active", isActive);
        s.setAttribute("aria-hidden", !isActive);
      });
      dots.forEach((d, i) => d.classList.toggle("active", i === n));
      current = n;
    };

    const nextSlide = () => show((current + 1) % slides.length);
    const prevSlide = () => show((current - 1 + slides.length) % slides.length);

    // events
    next.addEventListener("click", () => {
      nextSlide();
      resetTimer();
    });
    prev.addEventListener("click", () => {
      prevSlide();
      resetTimer();
    });
    dots.forEach((d) =>
      d.addEventListener("click", (e) => {
        show(Number(d.dataset.slide));
        resetTimer();
      }),
    );

    // auto-play
    function startTimer() {
      timer = setInterval(nextSlide, 5000);
    }
    function stopTimer() {
      if (timer) clearInterval(timer);
    }
    function resetTimer() {
      stopTimer();
      startTimer();
    }

    slider.addEventListener("mouseenter", stopTimer);
    slider.addEventListener("mouseleave", startTimer);

    // keyboard
    slider.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") prevSlide();
      if (e.key === "ArrowRight") nextSlide();
    });

    // init
    show(0);
    startTimer();
  }
});

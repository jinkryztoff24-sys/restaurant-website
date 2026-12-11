/* Oishiidon concept site — behavior
   Everything here is dependency-free and works on any static host. */

// ---- Site settings (edit these) --------------------------------------
const SITE = {
  email: "oishiidonjapaneserestaurant@gmail.com",
  // Optional: paste a Formspree / Web3Forms / Getform endpoint URL here to
  // send inquiries straight to the owner's inbox without opening a mail app.
  // Leave "" to use the built-in "open my email app" fallback.
  formEndpoint: ""
};
// -----------------------------------------------------------------------

document.documentElement.classList.remove("no-js");

// Mobile navigation
const toggle = document.querySelector(".nav-toggle");
const links = document.querySelector(".nav-links");
if (toggle && links) {
  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  links.addEventListener("click", (e) => {
    if (e.target.closest("a")) {
      links.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      links.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });
}

// Scroll reveal
const revealEls = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
    });
  }, { threshold: 0.12 });
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("in"));
}

// Menu tabs
const tabs = document.querySelectorAll(".tab");
if (tabs.length) {
  tabs.forEach((tab) => tab.addEventListener("click", () => {
    tabs.forEach((t) => t.setAttribute("aria-selected", "false"));
    tab.setAttribute("aria-selected", "true");
    document.querySelectorAll(".menu-panel").forEach((p) => {
      p.hidden = p.id !== tab.getAttribute("aria-controls");
    });
  }));
}

// Gallery lightbox
const lightbox = document.querySelector(".lightbox");
if (lightbox) {
  const big = lightbox.querySelector("img");
  const close = () => lightbox.classList.remove("open");
  document.querySelectorAll(".gallery button").forEach((btn) => {
    btn.addEventListener("click", () => {
      const img = btn.querySelector("img");
      big.src = img.dataset.full || img.src;
      big.alt = img.alt;
      lightbox.classList.add("open");
    });
  });
  lightbox.addEventListener("click", (e) => { if (e.target !== big) close(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
}

// Contact form
const form = document.querySelector("#contact-form");
if (form) {
  const status = form.querySelector(".form-status");
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (form.website && form.website.value) return; // honeypot
    const data = Object.fromEntries(new FormData(form).entries());
    delete data.website;
    const subject = `Website inquiry: ${data.topic || "General"} (${data.name})`;
    const body = `Name: ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone || "-"}\nTopic: ${data.topic}\n\n${data.message}`;

    if (SITE.formEndpoint) {
      try {
        const res = await fetch(SITE.formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", "Accept": "application/json" },
          body: JSON.stringify(data)
        });
        if (!res.ok) throw new Error("bad response");
        form.reset();
        status.className = "form-status ok";
        status.textContent = "Thank you! Your message was sent. We will get back to you soon.";
      } catch (err) {
        status.className = "form-status err";
        status.textContent = "Sorry, something went wrong. Please email us directly at " + SITE.email + ".";
      }
    } else {
      window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      status.className = "form-status ok";
      status.textContent = "Your email app should open with your message ready to send.";
    }
  });
}

// Footer year
document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));

// Idreesia Chargha House — mobile menu, scroll-spy, reveal, FAQ, lightbox
(function () {
  "use strict";

  // Mobile menu (instant toggle, hidden by default at all widths)
  var toggle = document.querySelector("[data-menu-toggle]");
  var menu = document.querySelector("[data-mobile-menu]");
  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      var open = menu.hidden;
      menu.hidden = !open;
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      toggle.innerHTML = open
        ? '<i class="bi bi-x-lg" aria-hidden="true"></i>'
        : '<i class="bi bi-list" aria-hidden="true"></i>';
    });
    menu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        menu.hidden = true;
        toggle.setAttribute("aria-expanded", "false");
        toggle.innerHTML = '<i class="bi bi-list" aria-hidden="true"></i>';
      });
    });
  }

  // Scroll-spy
  var navLinks = document.querySelectorAll(".main-nav a[href^='#']");
  var spy = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          navLinks.forEach(function (link) {
            link.classList.toggle(
              "active",
              link.getAttribute("href") === "#" + entry.target.id
            );
          });
        }
      });
    },
    { rootMargin: "-38% 0px -55% 0px" }
  );
  ["house", "chargha", "journey", "gallery", "find"].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) spy.observe(el);
  });

  // Reveal on scroll
  var revealer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          revealer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal").forEach(function (el) {
    revealer.observe(el);
  });

  // FAQ accordion
  document.querySelectorAll(".faq-q").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var answer = btn.nextElementSibling;
      var open = btn.getAttribute("aria-expanded") === "true";
      document.querySelectorAll(".faq-q").forEach(function (other) {
        other.setAttribute("aria-expanded", "false");
        other.nextElementSibling.hidden = true;
      });
      if (!open) {
        btn.setAttribute("aria-expanded", "true");
        answer.hidden = false;
      }
    });
  });

  // Lightbox
  var overlay = document.querySelector("[data-lightbox-overlay]");
  var overlayImg = document.querySelector("[data-lightbox-img]");
  var closeBtn = document.querySelector("[data-lightbox-close]");
  var lastFocus = null;
  function closeLightbox() {
    overlay.hidden = true;
    overlayImg.src = "";
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }
  document.querySelectorAll("[data-lightbox]").forEach(function (item) {
    item.addEventListener("click", function () {
      var img = item.querySelector("img");
      lastFocus = item;
      overlayImg.src = img.getAttribute("data-full") || img.src;
      overlayImg.alt = img.alt;
      overlay.hidden = false;
      document.body.style.overflow = "hidden";
      closeBtn.focus();
    });
  });
  if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
  if (overlay) {
    overlay.addEventListener("click", function (e) {
      if (e.target === overlay) closeLightbox();
    });
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && overlay && !overlay.hidden) closeLightbox();
  });
})();

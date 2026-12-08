// Mayank Traders website scripts
// Shop WhatsApp number (country code 91 + 10-digit number, no + or spaces)
var SHOP_WHATSAPP = "919693832271";

document.addEventListener("DOMContentLoaded", function () {

  /* ---------- 1. Mobile menu toggle ---------- */
  var navToggle = document.getElementById("navToggle");
  var mainNav = document.getElementById("mainNav");

  function closeMenu() {
    mainNav.classList.remove("open");
    navToggle.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open menu");
  }

  navToggle.addEventListener("click", function () {
    var isOpen = mainNav.classList.toggle("open");
    navToggle.classList.toggle("open", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  });

  // Close the menu after tapping a link
  mainNav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", closeMenu);
  });

  /* ---------- 2. Highlight the current section in the menu ---------- */
  var sections = document.querySelectorAll("main section[id]");
  var navLinks = mainNav.querySelectorAll("a");

  function highlightNav() {
    var scrollPos = window.scrollY + 120;
    var currentId = "home";
    sections.forEach(function (section) {
      if (section.offsetTop <= scrollPos) {
        currentId = section.id;
      }
    });
    navLinks.forEach(function (link) {
      link.classList.toggle("active", link.getAttribute("href") === "#" + currentId);
    });
  }
  window.addEventListener("scroll", highlightNav);
  highlightNav();

  /* ---------- 3. Product filter buttons ---------- */
  var filterButtons = document.querySelectorAll(".filter-btn");
  var products = document.querySelectorAll(".product");

  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      var filter = button.getAttribute("data-filter");

      filterButtons.forEach(function (b) { b.classList.remove("active"); });
      button.classList.add("active");

      products.forEach(function (product) {
        var matches = filter === "all" || product.getAttribute("data-category") === filter;
        product.classList.toggle("hidden", !matches);
      });
    });
  });

  /* ---------- 4. "Enquire on WhatsApp" buttons ---------- */
  document.querySelectorAll(".enquire").forEach(function (button) {
    button.addEventListener("click", function () {
      var product = button.getAttribute("data-product");
      var text = "Hello Mayank Traders, I want to know about " + product.toLowerCase() + " (models and prices).";
      openWhatsApp(text);
    });
  });

  /* ---------- 5. Contact form: validate, then open WhatsApp ---------- */
  var form = document.getElementById("contactForm");
  var nameInput = document.getElementById("name");
  var phoneInput = document.getElementById("phone");
  var messageInput = document.getElementById("message");

  function setError(input, errorId, message) {
    document.getElementById(errorId).textContent = message;
    input.classList.toggle("invalid", message !== "");
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    var name = nameInput.value.trim();
    var phone = phoneInput.value.trim();
    var message = messageInput.value.trim();
    var valid = true;

    if (name.length < 2) {
      setError(nameInput, "nameError", "Please enter your name.");
      valid = false;
    } else {
      setError(nameInput, "nameError", "");
    }

    // Phone is optional, but if given it must be a valid 10-digit Indian mobile number
    var digits = phone.replace(/[\s-]/g, "");
    if (phone !== "" && !/^(\+91|91|0)?[6-9]\d{9}$/.test(digits)) {
      setError(phoneInput, "phoneError", "Please enter a valid 10-digit mobile number.");
      valid = false;
    } else {
      setError(phoneInput, "phoneError", "");
    }

    if (message.length < 5) {
      setError(messageInput, "messageError", "Please write a short message.");
      valid = false;
    } else {
      setError(messageInput, "messageError", "");
    }

    if (!valid) { return; }

    var text = "Hello Mayank Traders,\n" +
               "My name is " + name + ".\n" +
               (phone ? "My phone number: " + phone + "\n" : "") +
               "Message: " + message;

    openWhatsApp(text);
    form.reset();
  });

  /* ---------- 6. Photo viewer for the gallery ---------- */
  var lightbox = document.getElementById("lightbox");
  var lightboxImg = document.getElementById("lightboxImg");
  var lightboxClose = document.getElementById("lightboxClose");

  function closeLightbox() {
    lightbox.hidden = true;
    lightboxImg.src = "";
  }

  document.querySelectorAll(".gallery-item").forEach(function (item) {
    item.addEventListener("click", function () {
      var img = item.querySelector("img");
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightbox.hidden = false;
      lightboxClose.focus();
    });
  });

  lightboxClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", function (event) {
    if (event.target === lightbox) { closeLightbox(); }
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && !lightbox.hidden) { closeLightbox(); }
  });

  /* ---------- 7. Footer year ---------- */
  document.getElementById("year").textContent = new Date().getFullYear();
});

/* Opens WhatsApp with a prefilled message to the shop */
function openWhatsApp(text) {
  var url = "https://wa.me/" + SHOP_WHATSAPP + "?text=" + encodeURIComponent(text);
  window.open(url, "_blank", "noopener");
}

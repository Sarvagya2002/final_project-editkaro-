// Global JavaScript for EditKaro.in
const GOOGLE_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycby6hBZ24zoVYwd6i77EYMZv0pBJwGvykQFwAxMImqwZbz_NQW1r9eCqsNixn4tFWEC_5g/exec"; // REPLACE WITH YOUR ACTUAL URL

document.addEventListener("DOMContentLoaded", function () {
  // Mobile Navigation Toggle - FIXED
  const navToggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector(".nav-links");

  if (navToggle) {
    navToggle.addEventListener("click", function () {
      navLinks.classList.toggle("active");
      this.classList.toggle("active");

      // Close menu when clicking on a link (mobile)
      document.querySelectorAll(".nav-links a").forEach((link) => {
        link.addEventListener("click", () => {
          navLinks.classList.remove("active");
          navToggle.classList.remove("active");
        });
      });
    });
  }

  // Close mobile menu when clicking outside
  document.addEventListener("click", function (event) {
    const isClickInsideNav =
      navToggle.contains(event.target) || navLinks.contains(event.target);
    if (
      !isClickInsideNav &&
      navLinks &&
      navLinks.classList.contains("active")
    ) {
      navLinks.classList.remove("active");
      if (navToggle) navToggle.classList.remove("active");
    }
  });

  // Email Form Submission
  const emailForm = document.getElementById("emailForm");
  const formMessage = document.getElementById("formMessage");

  if (emailForm) {
    emailForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const email = document.getElementById("email").value;

      // Simple validation
      if (!validateEmail(email)) {
        showMessage("Please enter a valid email address.", "error");
        return;
      }

      // Submit to Google Sheets
      submitEmailToSheets(email);
    });
  }

  // Email validation function
  function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  }

  // Show message function for email form
  function showMessage(message, type) {
    if (formMessage) {
      formMessage.textContent = message;
      formMessage.className = "form-message " + type;
      formMessage.style.display = "block";

      // Hide message after 5 seconds
      setTimeout(() => {
        formMessage.style.display = "none";
      }, 5000);
    }
  }

  // Submit email to Google Sheets
  async function submitEmailToSheets(email) {
    try {
      showMessage("Subscribing...", "success");
      console.log("Attempting to submit email:", email);

      // Use mode: 'no-cors' for Google Apps Script
      const response = await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          type: "email",
          email: email,
        }),
      });

      // Since we use 'no-cors', we can't read the response, but the request goes through
      // Wait a moment for the request to complete
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // Assume success since we can't read the response
      showMessage(
        "Thank you for subscribing! We'll be in touch soon.",
        "success"
      );
      emailForm.reset();
    } catch (error) {
      console.error("Error submitting email:", error);
      showMessage(
        "Sorry, there was an error. Please try again later.",
        "error"
      );
    }
  }

  // Smooth scrolling for navigation links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    });
  });

  // Navbar background on scroll
  window.addEventListener("scroll", function () {
    const navbar = document.querySelector(".navbar");
    if (window.scrollY > 100) {
      navbar.style.background = "rgba(11, 18, 32, 0.98)";
      navbar.style.backdropFilter = "blur(20px)";
    } else {
      navbar.style.background = "rgba(11, 18, 32, 0.95)";
      navbar.style.backdropFilter = "blur(20px)";
    }
  });

  // Animation on scroll
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
      }
    });
  }, observerOptions);

  // Observe elements for animation
  document
    .querySelectorAll(".service-card, .floating-card, .preview-item")
    .forEach((el) => {
      el.style.opacity = "0";
      el.style.transform = "translateY(30px)";
      el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
      observer.observe(el);
    });

  // Current year for footer
  const currentYear = new Date().getFullYear();
  const yearElement = document.querySelector(".footer-bottom p");
  if (yearElement) {
    yearElement.innerHTML = `&copy; ${currentYear} EditKaro.in. All rights reserved.`;
  }
});

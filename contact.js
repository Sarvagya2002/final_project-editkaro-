// Contact Form JavaScript - Using no-cors mode
const CONTACT_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycby6hBZ24zoVYwd6i77EYMZv0pBJwGvykQFwAxMImqwZbz_NQW1r9eCqsNixn4tFWEC_5g/exec";

document.addEventListener("DOMContentLoaded", function () {
  console.log("=== CONTACT.JS LOADED ===");

  const contactForm = document.getElementById("contactForm");
  const contactMessage = document.getElementById("contactMessage");

  console.log("Form found:", !!contactForm);
  console.log("Message element found:", !!contactMessage);

  if (!contactForm) {
    console.error("❌ CONTACT FORM NOT FOUND!");
    return;
  }

  contactForm.addEventListener("submit", async function (e) {
    e.preventDefault();
    console.log("🎯 FORM SUBMIT TRIGGERED");

    // Get form data
    const formData = {
      name: document.getElementById("name").value,
      email: document.getElementById("email").value,
      phone: document.getElementById("phone").value,
      service: document.getElementById("service").value,
      budget: document.getElementById("budget").value,
      message: document.getElementById("message").value,
    };

    console.log("📝 Form data:", formData);

    // Validation
    if (!formData.name || !formData.email || !formData.message) {
      showContactMessage("Please fill in all required fields.", "error");
      return;
    }

    if (!validateContactEmail(formData.email)) {
      showContactMessage("Please enter a valid email address.", "error");
      return;
    }

    console.log("✅ Validation passed, submitting...");
    await submitContactForm(formData);
  });

  // FAQ functionality
  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach((item) => {
    const question = item.querySelector(".faq-question");
    question.addEventListener("click", () => {
      faqItems.forEach((otherItem) => {
        if (otherItem !== item) otherItem.classList.remove("active");
      });
      item.classList.toggle("active");
    });
  });

  function validateContactEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  }

  function showContactMessage(message, type) {
    console.log(`📢 Showing message: ${message} (${type})`);
    if (contactMessage) {
      contactMessage.textContent = message;
      contactMessage.className = "form-message " + type;
      contactMessage.style.display = "block";

      setTimeout(() => {
        contactMessage.style.display = "none";
      }, 5000);
    } else {
      alert(`${type.toUpperCase()}: ${message}`);
    }
  }

  async function submitContactForm(formData) {
    try {
      showContactMessage("Submitting your message...", "success");
      console.log("🚀 Sending to Google Sheets (no-cors mode)...");

      // Use the SAME approach as your working email form
      const response = await fetch(CONTACT_SCRIPT_URL, {
        method: "POST",
        mode: "no-cors", // This prevents CORS errors
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          type: "contact",
          ...formData,
        }),
      });

      console.log("📡 Request sent (no-cors mode)");

      // Since we use 'no-cors', we can't read the response
      // Wait a moment for the request to complete
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // Assume success since we can't read the response (same as email form)
      showContactMessage(
        "Thank you for your message! We'll get back to you within 24 hours.",
        "success"
      );
      contactForm.reset();
      console.log("🎉 Form submitted successfully!");

      // Check Google Sheet
      setTimeout(() => {
        console.log("📊 Check your Google Sheet for 'Contact Submissions' tab");
      }, 1000);
    } catch (error) {
      console.error("💥 Error:", error);
      showContactMessage(
        "Sorry, there was an error. Please try again later.",
        "error"
      );
    }
  }
});

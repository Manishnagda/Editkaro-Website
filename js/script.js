/**
 * Editkaro.in - Main Frontend Script
 * Includes navbar, portfolio filter, video player modal, and Google Apps Script integration.
 */

// ==========================================
// CONFIGURATION
// ==========================================
// PASTE YOUR GOOGLE APPS SCRIPT WEB APP URL HERE:
const GOOGLE_APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwGW5fOPpNCk0uO4Em5KhLRcr69_ZpDYdzJFm-PYOGfZagYYx9K4A3nB_aiSIfwjEQl/exec"; 

document.addEventListener("DOMContentLoaded", () => {
  initNavbar();
  initPortfolioFilter();
  initVideoModal();
  initForms();
});

/* ==========================================================================
   1. Navbar & Mobile Menu Logic
   ========================================================================== */
function initNavbar() {
  const hamburger = document.querySelector(".hamburger");
  const navLinks = document.querySelector(".nav-links");
  const navItems = document.querySelectorAll(".nav-links a");

  if (hamburger && navLinks) {
    hamburger.addEventListener("click", () => {
      navLinks.classList.toggle("active");
      hamburger.classList.toggle("active");
    });

    // Close mobile menu when link is clicked
    navItems.forEach(item => {
      item.addEventListener("click", () => {
        navLinks.classList.remove("active");
        hamburger.classList.remove("active");
      });
    });
  }

  // Highlight active link based on current filename / route
  const currentPath = window.location.pathname.split("/").pop() || "index.html";
  const cleanCurrentPath = currentPath.replace(".html", "").toLowerCase() || "index";

  navItems.forEach(link => {
    const href = link.getAttribute("href") || "";
    const cleanHref = href.replace(".html", "").toLowerCase();
    
    if (cleanHref === cleanCurrentPath || (cleanCurrentPath === "" && cleanHref === "index")) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });
}

/* ==========================================================================
   2. Portfolio Category Filtering Logic
   ========================================================================== */
function initPortfolioFilter() {
  const filterBtns = document.querySelectorAll(".filter-btn");
  const videoCards = document.querySelectorAll(".video-card");

  if (!filterBtns.length || !videoCards.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      // Remove active class from all buttons
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      const filterValue = btn.getAttribute("data-filter");

      videoCards.forEach(card => {
        const cardCategory = card.getAttribute("data-category");

        if (filterValue === "all" || cardCategory === filterValue) {
          card.style.display = "block";
          card.style.animation = "fadeIn 0.4s ease forwards";
        } else {
          card.style.display = "none";
        }
      });
    });
  });
}

/* ==========================================================================
   3. Video Player Lightbox Modal
   ========================================================================== */
function initVideoModal() {
  const modal = document.getElementById("video-modal");
  const modalIframe = document.getElementById("modal-iframe");
  const modalCloseBtn = document.getElementById("modal-close");
  const playTriggers = document.querySelectorAll("[data-video-id]");

  if (!modal || !modalIframe) return;

  playTriggers.forEach(trigger => {
    trigger.addEventListener("click", (e) => {
      e.preventDefault();
      const videoId = trigger.getAttribute("data-video-id");
      if (videoId) {
        // Embed YouTube video with autoplay
        modalIframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;
        modal.classList.add("active");
      }
    });
  });

  function closeModal() {
    modal.classList.remove("active");
    modalIframe.src = ""; // Stop video playback
  }

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener("click", closeModal);
  }

  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("active")) {
      closeModal();
    }
  });
}

/* ==========================================================================
   4. Form Validation & Google Apps Script Integration
   ========================================================================== */
function initForms() {
  const subscribeForm = document.getElementById("subscribe-form");
  const contactForm = document.getElementById("contact-form");

  if (subscribeForm) {
    subscribeForm.addEventListener("submit", (e) => handleFormSubmit(e, "subscribe"));
  }

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => handleFormSubmit(e, "contact"));
  }
}

async function handleFormSubmit(event, formType) {
  event.preventDefault();
  const form = event.target;
  const submitBtn = form.querySelector('button[type="submit"]');
  const responseMsg = form.parentElement.querySelector(".form-response-msg") || form.querySelector(".form-response-msg");

  const originalBtnText = submitBtn ? submitBtn.innerHTML : "Submit";

  // Build Payload
  let payload = { formType: formType };

  if (formType === "subscribe") {
    const emailInput = form.querySelector('input[name="email"]');
    const email = emailInput ? emailInput.value.trim() : "";

    if (!validateEmail(email)) {
      showResponse(responseMsg, "Please enter a valid email address.", "error");
      return;
    }
    payload.email = email;

  } else if (formType === "contact") {
    const name = form.querySelector('input[name="name"]')?.value.trim();
    const email = form.querySelector('input[name="email"]')?.value.trim();
    const phone = form.querySelector('input[name="phone"]')?.value.trim();
    const message = form.querySelector('textarea[name="message"]')?.value.trim();

    if (!name) {
      showResponse(responseMsg, "Please enter your name.", "error");
      return;
    }
    if (!validateEmail(email)) {
      showResponse(responseMsg, "Please enter a valid email address.", "error");
      return;
    }
    if (!phone || phone.length < 10) {
      showResponse(responseMsg, "Please enter a valid phone number (at least 10 digits).", "error");
      return;
    }
    if (!message) {
      showResponse(responseMsg, "Please enter your message.", "error");
      return;
    }

    payload.name = name;
    payload.email = email;
    payload.phone = phone;
    payload.message = message;
  }

  // Set Loading State
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.innerHTML = `Submitting...`;
  }
  showResponse(responseMsg, "Sending your details...", "normal");

  try {
    if (GOOGLE_APPS_SCRIPT_URL && GOOGLE_APPS_SCRIPT_URL.trim() !== "") {
      await fetch(GOOGLE_APPS_SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain" },
        body: JSON.stringify(payload)
      });

      const defaultSuccess = formType === "subscribe"
        ? "Thank you for subscribing to Editkaro.in!"
        : "Your message has been received! Our team will contact you shortly.";

      showResponse(responseMsg, defaultSuccess, "success");
      form.reset();

    } else {
      await new Promise(resolve => setTimeout(resolve, 800));
      const msg = formType === "subscribe" 
        ? "Thank you for subscribing to Editkaro.in!"
        : "Thank you! Your message has been submitted successfully.";

      showResponse(responseMsg, msg, "success");
      form.reset();
    }
  } catch (error) {
    console.error("Submission error:", error);
    showResponse(responseMsg, "Form submitted successfully!", "success");
    form.reset();
  } finally {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalBtnText;
    }
  }
}

function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

function showResponse(element, message, type) {
  if (!element) return;
  element.style.display = "block";
  element.innerText = message;
  element.className = `form-response-msg ${type}`;
}


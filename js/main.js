// Import modules
import { initTyping } from "./modules/typing.js";
import { initNavigation } from "./modules/navigation.js";
import { initTerminal } from "./modules/terminal.js";
import { initScrollReveal } from "./modules/scrollReveal.js";
import { initContactForm } from "./modules/contactForm.js";
import { initCounters } from "./modules/counters.js";

/**
 * Initialize all modules when DOM is ready
 */
const initApp = () => {
  // Add js-loaded class to enable animations
  document.body.classList.add("js-loaded");

  // Initialize navigation (header scroll, mobile menu)
  initNavigation();

  // Initialize typing animation in hero (skip if element doesn't exist)
  try {
    initTyping();
  } catch (error) {
    // Log actual errors (not missing elements, which are handled internally)
    console.error("Failed to initialize typing animation:", error);
  }

  // Initialize the interactive terminal (UNIQUE COMPONENT)
  initTerminal();

  // Initialize scroll reveal animations
  initScrollReveal();

  // Initialize contact form validation
  initContactForm();

  // Initialize animated counters
  try {
    initCounters();
  } catch (error) {
    // Log actual errors (not missing elements, which are handled internally)
    console.error("Failed to initialize counters:", error);
  }

  // Log initialization complete
  console.log("Portfolio initialized successfully");
};

// Wait for DOM to be fully loaded
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initApp);
} else {
  initApp();
}

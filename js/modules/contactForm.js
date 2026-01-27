/**
 * Initialize contact form handling
 */
export const initContactForm = () => {
  const form = document.getElementById("contactForm");
  const successMessage = document.getElementById("formSuccess");

  if (!form) {
    return;
  }

  /**
   * Validate email format
   * @param {string} email - Email to validate
   * @returns {boolean} Is valid email
   */
  const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  /**
   * Show error on input
   * @param {HTMLElement} input - Input element
   * @param {string} message - Error message
   */
  const showError = (input, message) => {
    input.classList.add("error");

    // Remove existing error message
    const existingError = input.parentElement.querySelector(".error-message");
    if (existingError) {
      existingError.remove();
    }

    // Add new error message
    const errorDiv = document.createElement("div");
    errorDiv.className = "error-message";
    errorDiv.textContent = message;
    errorDiv.style.cssText = `
      color: #e06c75;
      font-size: 0.8rem;
      margin-top: 4px;
    `;
    input.parentElement.appendChild(errorDiv);
  };

  /**
   * Clear error from input
   * @param {HTMLElement} input - Input element
   */
  const clearError = (input) => {
    input.classList.remove("error");
    const errorMessage = input.parentElement.querySelector(".error-message");
    if (errorMessage) {
      errorMessage.remove();
    }
  };

  /**
   * Validate form
   * @returns {boolean} Is form valid
   */
  const validateForm = () => {
    let isValid = true;
    const nameInput = form.querySelector("#name");
    const emailInput = form.querySelector("#email");
    const messageInput = form.querySelector("#message");

    // Validate name
    if (!nameInput.value.trim()) {
      showError(nameInput, "Please enter your name");
      isValid = false;
    } else if (nameInput.value.trim().length < 2) {
      showError(nameInput, "Name must be at least 2 characters");
      isValid = false;
    } else {
      clearError(nameInput);
    }

    // Validate email
    if (!emailInput.value.trim()) {
      showError(emailInput, "Please enter your email");
      isValid = false;
    } else if (!isValidEmail(emailInput.value)) {
      showError(emailInput, "Please enter a valid email");
      isValid = false;
    } else {
      clearError(emailInput);
    }

    // Validate message
    if (!messageInput.value.trim()) {
      showError(messageInput, "Please enter a message");
      isValid = false;
    } else if (messageInput.value.trim().length < 10) {
      showError(messageInput, "Message must be at least 10 characters");
      isValid = false;
    } else {
      clearError(messageInput);
    }

    return isValid;
  };

  /**
   * Handle form submission
   * @param {Event} event - Submit event
   */
  const handleSubmit = (event) => {
    event.preventDefault();

    if (!validateForm()) {
      return;
    }

    // Get form data
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);

    // Log form data (in production, this would send to a backend)
    // Note: You could add "form is currently for demonstration purposes, please email me directly at khatri.kas@northeastern.edu"
    console.log("Form submitted:", data);

    // Show success message
    form.style.display = "none";
    successMessage.hidden = false;

    // Reset form after delay
    setTimeout(() => {
      form.reset();
      form.style.display = "flex";
      successMessage.hidden = true;
    }, 5000);
  };

  /**
   * Handle input focus
   * @param {Event} event - Focus event
   */
  const handleInputFocus = (event) => {
    clearError(event.target);
  };

  // Event listeners
  form.addEventListener("submit", handleSubmit);

  // Clear errors on focus
  const inputs = form.querySelectorAll(".form-input");
  inputs.forEach((input) => {
    input.addEventListener("focus", handleInputFocus);
  });

  // Real-time validation on blur
  inputs.forEach((input) => {
    input.addEventListener("blur", () => {
      if (input.value.trim()) {
        validateForm();
      }
    });
  });
};

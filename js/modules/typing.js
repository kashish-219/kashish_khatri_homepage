// Phrases to cycle through
const phrases = [
  "full-stack applications",
  "AI-powered solutions",
  "intuitive user experiences",
  "scalable backend systems",
  "beautiful interfaces",
];

/**
 * Initialize the typing animation
 */
export const initTyping = () => {
  const typingElement = document.getElementById("typingText");

  if (!typingElement) {
    return;
  }

  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 100;

  /**
   * Type or delete characters
   */
  const type = () => {
    const currentPhrase = phrases[phraseIndex];

    if (isDeleting) {
      // Remove a character
      typingElement.textContent = currentPhrase.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 50;
    } else {
      // Add a character
      typingElement.textContent = currentPhrase.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 100;
    }

    // Check if word is complete
    if (!isDeleting && charIndex === currentPhrase.length) {
      // Pause at end of word
      typingSpeed = 2000;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      // Move to next word
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      typingSpeed = 500;
    }

    setTimeout(type, typingSpeed);
  };

  // Start typing animation
  setTimeout(type, 1000);
};

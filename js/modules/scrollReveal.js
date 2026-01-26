/**
 * Initialize scroll reveal animations
 */
export const initScrollReveal = () => {
  // Elements to animate - select all elements with reveal class
  const revealElements = document.querySelectorAll(".reveal");

  // Add reveal class to elements
  revealElements.forEach((element) => {
    element.classList.add("reveal");
  });

  /**
   * Intersection Observer callback
   * @param {IntersectionObserverEntry[]} entries - Observed entries
   */
  const handleIntersect = (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        // Add stagger delay based on element index within parent
        const parent = entry.target.parentElement;
        const siblings = parent.querySelectorAll(".reveal");
        const index = Array.from(siblings).indexOf(entry.target);

        // Apply stagger delay (max 0.4s)
        const delay = Math.min(index * 0.1, 0.4);
        entry.target.style.transitionDelay = `${delay}s`;

        // Trigger animation
        entry.target.classList.add("active");
      }
    });
  };

  // Create observer
  const observerOptions = {
    root: null,
    rootMargin: "0px 0px -100px 0px",
    threshold: 0.1,
  };

  const observer = new IntersectionObserver(handleIntersect, observerOptions);

  // Observe all reveal elements
  revealElements.forEach((element) => {
    observer.observe(element);
  });

  /**
   * Handle elements that should animate on page load
   */
  const animateOnLoad = () => {
    // Hero section elements animate immediately
    const heroElements = document.querySelectorAll(
      ".hero-greeting, .hero-name, .hero-title, .hero-description, " +
        ".hero-cta, .hero-availability, .hero-visual"
    );

    heroElements.forEach((element, index) => {
      element.style.animationDelay = `${index * 0.1}s`;
    });
  };

  // Run on load
  animateOnLoad();
};

/**
 * Initialize animated counters
 */
export const initCounters = () => {
  const counterElements = document.querySelectorAll(".highlight-number");

  if (counterElements.length === 0) {
    return;
  }

  /**
   * Animate a counter from 0 to target value
   * @param {HTMLElement} element - Counter element
   */
  const animateCounter = (element) => {
    const target = parseFloat(element.textContent);
    const duration = 2000; // 2 seconds
    const startTime = performance.now();
    const isDecimal = element.textContent.includes(".");

    /**
     * Update counter value on each frame
     * @param {number} currentTime - Current animation frame time
     */
    const updateCounter = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Easing function for smooth animation
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      const currentValue = target * easeOutQuart;

      // Format display value
      if (isDecimal) {
        element.textContent = currentValue.toFixed(2);
      } else if (target >= 1000) {
        element.textContent = Math.floor(currentValue / 1000) + "K+";
      } else {
        element.textContent = Math.floor(currentValue);
      }

      // Continue animation if not complete
      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      } else {
        // Ensure final value is exact
        element.textContent = element.dataset.originalValue;
      }
    };

    requestAnimationFrame(updateCounter);
  };

  /**
   * Intersection Observer callback
   * @param {IntersectionObserverEntry[]} entries - Observed entries
   * @param {IntersectionObserver} observer - Observer instance
   */
  const handleIntersect = (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        // Store original value
        entry.target.dataset.originalValue = entry.target.textContent;

        // Start animation
        animateCounter(entry.target);

        // Stop observing this element
        observer.unobserve(entry.target);
      }
    });
  };

  // Create observer
  const observerOptions = {
    root: null,
    rootMargin: "0px",
    threshold: 0.5,
  };

  const observer = new IntersectionObserver(handleIntersect, observerOptions);

  // Observe all counter elements
  counterElements.forEach((element) => {
    observer.observe(element);
  });
};

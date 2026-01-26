/**
 * Initialize navigation functionality
 */
export const initNavigation = () => {
  const header = document.getElementById("header");
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");
  const navLinks = document.querySelectorAll(".nav-link");

  /**
   * Handle scroll event for header background
   */
  const handleScroll = () => {
    if (window.scrollY > 50) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }

    // Update active nav link based on scroll position
    updateActiveLink();
  };

  /**
   * Toggle mobile menu
   */
  const toggleMobileMenu = () => {
    navToggle.classList.toggle("active");
    navMenu.classList.toggle("active");
    navToggle.setAttribute("aria-expanded", navToggle.classList.contains("active"));

    // Prevent body scroll when menu is open
    document.body.style.overflow = navMenu.classList.contains("active") ? "hidden" : "";
  };

  /**
   * Close mobile menu
   */
  const closeMobileMenu = () => {
    navToggle.classList.remove("active");
    navMenu.classList.remove("active");
    navToggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  };

  /**
   * Update active nav link based on scroll position
   */
  const updateActiveLink = () => {
    const sections = document.querySelectorAll("section[id]");
    const scrollPosition = window.scrollY + 100;

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute("id");

      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        navLinks.forEach((link) => {
          link.classList.remove("active");
          if (link.getAttribute("href") === `#${sectionId}`) {
            link.classList.add("active");
          }
        });
      }
    });
  };

  /**
   * Smooth scroll to section
   * @param {Event} event - Click event
   */
  const handleNavClick = (event) => {
    const href = event.currentTarget.getAttribute("href");

    if (href.startsWith("#")) {
      event.preventDefault();
      const targetSection = document.querySelector(href);

      if (targetSection) {
        const offsetTop = targetSection.offsetTop - 80;
        window.scrollTo({
          top: offsetTop,
          behavior: "smooth",
        });
      }

      // Close mobile menu after click
      closeMobileMenu();
    }
  };

  // Event listeners
  window.addEventListener("scroll", handleScroll, { passive: true });

  if (navToggle) {
    navToggle.addEventListener("click", toggleMobileMenu);
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", handleNavClick);
  });

  // Close menu on escape key
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navMenu.classList.contains("active")) {
      closeMobileMenu();
    }
  });

  // Initial check
  handleScroll();
};

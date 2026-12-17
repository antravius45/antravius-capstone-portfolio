// Shared interactions used across the portfolio pages.
document.querySelectorAll(".year").forEach((element) => {
  element.textContent = new Date().getFullYear();
});

// Mobile navigation menu.
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector("#nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    navLinks.classList.toggle("open", !isOpen);
  });
}

// Project gallery category filter.
const filterButtons = document.querySelectorAll(".filter-button");
const projectCards = document.querySelectorAll(".project-card");
const filterStatus = document.querySelector("#filter-status");

if (filterButtons.length && projectCards.length) {
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedFilter = button.dataset.filter;
      let visibleCount = 0;

      filterButtons.forEach((item) => {
        const selected = item === button;
        item.classList.toggle("active", selected);
        item.setAttribute("aria-pressed", String(selected));
      });

      projectCards.forEach((card) => {
        const shouldShow = selectedFilter === "all" || card.dataset.category === selectedFilter;
        card.hidden = !shouldShow;
        if (shouldShow) visibleCount += 1;
      });

      if (filterStatus) {
        filterStatus.textContent = `Showing ${visibleCount} ${visibleCount === 1 ? "project" : "projects"}.`;
      }
    });
  });
}

// Client-side contact form validation. This demo does not transmit messages.
const contactForm = document.querySelector("#contact-form");

if (contactForm) {
  const fields = [
    { id: "name", errorId: "name-error", message: "Please enter at least 2 characters.", valid: (value) => value.trim().length >= 2 },
    { id: "email", errorId: "email-error", message: "Please enter a valid email address.", valid: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) },
    { id: "message", errorId: "message-error", message: "Please enter a message with at least 10 characters.", valid: (value) => value.trim().length >= 10 }
  ];

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    let formIsValid = true;

    fields.forEach((field) => {
      const input = document.getElementById(field.id);
      const error = document.getElementById(field.errorId);
      const isValid = field.valid(input.value);

      input.setAttribute("aria-invalid", String(!isValid));
      error.textContent = isValid ? "" : field.message;
      if (!isValid) formIsValid = false;
    });

    const status = document.getElementById("form-status");
    status.classList.toggle("error-text", !formIsValid);

    if (formIsValid) {
      status.textContent = "Your message passed the form checks. This demo does not send messages.";
    } else {
      status.textContent = "Please correct the highlighted fields and try again.";
      const firstInvalid = contactForm.querySelector('[aria-invalid="true"]');
      if (firstInvalid) firstInvalid.focus();
    }
  });

  fields.forEach((field) => {
    const input = document.getElementById(field.id);
    input.addEventListener("input", () => {
      if (input.getAttribute("aria-invalid") === "true") {
        const isValid = field.valid(input.value);
        input.setAttribute("aria-invalid", String(!isValid));
        document.getElementById(field.errorId).textContent = isValid ? "" : field.message;
      }
    });
  });
}

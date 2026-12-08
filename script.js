// Shared interactions for the portfolio pages.
document.addEventListener("DOMContentLoaded", () => {
  // Keep the copyright year current.
  document.querySelectorAll(".current-year").forEach((element) => {
    element.textContent = new Date().getFullYear();
  });

  // Mobile navigation toggle.
  const navToggle = document.querySelector(".nav-toggle");
  const navigation = document.querySelector("#primary-nav");

  if (navToggle && navigation) {
    navToggle.addEventListener("click", () => {
      const isOpen = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!isOpen));
      navigation.classList.toggle("is-open", !isOpen);
    });
  }

  // Project category filter. This interaction changes visible page content.
  const filterButtons = document.querySelectorAll(".filter-button");
  const projectCards = document.querySelectorAll(".project-card");
  const filterStatus = document.querySelector("#filter-status");
  const emptyState = document.querySelector("#empty-state");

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
          const label = button.textContent.trim();
          filterStatus.textContent = `Showing ${visibleCount} ${label === "All" ? "" : label.toLowerCase() + " "}project${visibleCount === 1 ? "" : "s"}.`;
        }
        if (emptyState) emptyState.hidden = visibleCount !== 0;
      });
    });
  }

  // Front-end contact form validation. No message is sent or stored.
  const contactForm = document.querySelector("#contact-form");
  const formStatus = document.querySelector("#form-status");

  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        formStatus.textContent = "Please complete each field with a valid email address.";
        return;
      }
      formStatus.textContent = "Your entries look good. This demo form is not connected to a message service, so nothing was sent.";
      contactForm.reset();
    });
  }
});

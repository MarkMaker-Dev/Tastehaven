const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
const cartCount = document.getElementById("cartCount");
const cartButton = document.getElementById("cartButton");
const addButtons = document.querySelectorAll(".add-button");
const contactForm = document.getElementById("contactForm");
const formFeedback = document.getElementById("formFeedback");

let itemsInCart = 0;

// Open and close the mobile navigation menu.
menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

// Close the mobile menu after a navigation link is selected.
mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// A simple classroom demonstration of adding menu items to a cart.
addButtons.forEach((button) => {
  button.addEventListener("click", () => {
    itemsInCart += 1;
    cartCount.textContent = itemsInCart;
    cartButton.setAttribute("aria-label", `Shopping cart, ${itemsInCart} items`);
    button.innerHTML = "Added to order <span>✓</span>";
  });
});

// Demonstration form: this shows feedback but does not send data to a server.
contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const visitorName = document.getElementById("name").value.trim();
  formFeedback.textContent = `Thank you, ${visitorName}! Your message has been recorded for this demo.`;
  contactForm.reset();
});

// Keep the footer year current.
document.getElementById("year").textContent = new Date().getFullYear();

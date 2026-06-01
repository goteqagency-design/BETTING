const burger = document.getElementById("burger");
const mobileMenu = document.getElementById("mobileMenu");

burger?.addEventListener("click", () => {
  mobileMenu.classList.toggle("show");
});

// close menu when clicking a link
document.querySelectorAll("#mobileMenu a").forEach(a => {
  a.addEventListener("click", () => mobileMenu.classList.remove("show"));
});

// ------------ Mobile Menu ------------
let menu = document.getElementById("menu-icon");
let nav = document.querySelector(".navlist");

menu.onclick = () => {
  nav.classList.toggle("open");
};

// ------------ Typing Animation ------------
var typed = new Typed(".typing", {
  strings: ["Frontend Developer", "Designer", "Freelancer", "Coder"],
  typeSpeed: 100,
  backSpeed: 50,
  loop: true
});

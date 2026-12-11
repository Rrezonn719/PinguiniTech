/* Butoni i Menyse */
const menuToggle = document.getElementById("menuToggle");
const nav = document.querySelector(".site-header nav");
if (menuToggle) {
  menuToggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", open);
  });
}
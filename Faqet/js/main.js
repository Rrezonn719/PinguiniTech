/* Butoni i Menyse */
const menuToggle = document.getElementById("menuToggle");
const nav = document.querySelector(".site-header nav");
if (menuToggle) {
  menuToggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", open);
  });
}

/* Slider */
const slider = document.getElementById("slider");
if (slider) {
  const track = slider.querySelector(".slides");
  const total = track.children.length;
  const dotsBox = document.getElementById("dots");
  let current = 0;
  let timer;

  for (let i = 0; i < total; i++) {
    const dot = document.createElement("button");
    dot.setAttribute("aria-label", "Shko te slajdi " + (i + 1));
    dot.addEventListener("click", () => { goTo(i); restart(); });
    dotsBox.appendChild(dot);
  }

  function goTo(n) {
    current = (n + total) % total;
    track.style.transform = "translateX(-" + current * 100 + "%)";
    [...dotsBox.children].forEach((d, i) => d.classList.toggle("active", i === current));
  }
  function restart() { clearInterval(timer); timer = setInterval(() => goTo(current + 1), 5000); }

  document.getElementById("prevBtn").addEventListener("click", () => { goTo(current - 1); restart(); });
  document.getElementById("nextBtn").addEventListener("click", () => { goTo(current + 1); restart(); });
  goTo(0);
  restart();
}
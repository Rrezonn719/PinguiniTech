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

/* Shfaq / Fshih fjalëkalimin */
document.querySelectorAll(".toggle-pass").forEach(btn => {
  btn.addEventListener("click", () => {
    const input = document.getElementById(btn.dataset.target);
    const show = input.type === "password";
    input.type = show ? "text" : "password";
    btn.textContent = show ? "Fshih" : "Shfaq";
  });
});

/* Validimi i te dhenave Login  */
function setError(el, msg) {
  const holder = el.closest(".field") || el.parentElement;
  const out = holder.querySelector(".error") || el.parentElement.nextElementSibling;
  if (out) out.textContent = msg;
  el.classList.toggle("invalid", Boolean(msg));
  return !msg;
}

function validateField(el) {
  const v = el.value.trim();
  if (el.type === "checkbox") return setError(el, el.checked ? "" : "Duhet të pranosh kushtet.");
  if (el.required && !v) return setError(el, "Kjo fushë është e detyrueshme.");
  if (el.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return setError(el, "Shkruaj një email të vlefshëm.");
  if (el.minLength > 0 && v.length < el.minLength) return setError(el, "Minimumi është " + el.minLength + " karaktere.");
  return setError(el, "");
}

function handleForm(id, successText, extra) {
  const form = document.getElementById(id);
  if (!form) return;
  form.addEventListener("submit", e => {
    e.preventDefault();
    let ok = true;
    form.querySelectorAll("input:not([type=radio]), select").forEach(el => {
      if (el.type === "checkbox" && !el.required) return;
      if (!validateField(el)) ok = false;
    });
    if (extra && !extra(form)) ok = false;
    const msg = form.querySelector(".form-msg");
    msg.textContent = ok ? successText : "";
    if (ok) form.reset();
  });
}

handleForm("loginForm", "Hyrja u krye me sukses.");
handleForm("registerForm", "Llogaria u krijua me sukses.", form => {
  const p1 = form.querySelector("#rPass");
  const p2 = form.querySelector("#rPass2");
  return p1.value === p2.value || setError(p2, "Fjalëkalimet nuk përputhen.") && false;
});

/* Filtrimi i produkteve */
const filters = document.getElementById("filters");
if (filters) {
  filters.addEventListener("click", e => {
    const btn = e.target.closest(".chip");
    if (!btn) return;
    filters.querySelectorAll(".chip").forEach(c => c.classList.toggle("active", c === btn));
    document.querySelectorAll(".product").forEach(p => {
      p.classList.toggle("hidden", btn.dataset.filter !== "all" && p.dataset.cat !== btn.dataset.filter);
    });
  });
}

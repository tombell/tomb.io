const keys = document.querySelector(".keys");
const motion = matchMedia("(prefers-reduced-motion: no-preference)");

function highlight(event) {
  if (!motion.matches || event.pointerType === "touch") return;
  keys.style.setProperty("--x", event.clientX + "px");
  keys.style.setProperty("--y", event.clientY + "px");
  keys.classList.add("active");
}

function reset() {
  keys.classList.remove("active");
}

document.addEventListener("pointermove", highlight);
document.documentElement.addEventListener("pointerleave", reset);
window.addEventListener("blur", reset);
motion.addEventListener("change", reset);

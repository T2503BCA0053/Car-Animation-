"use strict";
const motion = document.querySelector("#motion");
const scene = document.querySelector(".scene");
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  motion.hidden = false;
  motion.addEventListener("click", () => {
    const paused = scene.classList.toggle("motion-paused");
    motion.setAttribute("aria-pressed", String(paused));
    motion.textContent = paused ? "Resume animation" : "Pause animation";
  });
}

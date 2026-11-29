const projectReel = document.querySelector("#project-reel");
const projectSet = projectReel.querySelector(".stage-set");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

const repeat = projectSet.cloneNode(true);
repeat.setAttribute("aria-hidden", "true");
for (const link of repeat.querySelectorAll("a")) {
  link.tabIndex = -1;
}
projectSet.after(repeat);

let setWidth = projectSet.getBoundingClientRect().width;
let hovered = false;
let touching = false;
let frame = 0;
let previousTime;
let offset = projectReel.scrollLeft;
let lastScroll = offset;

function advanceReel(time) {
  if (previousTime !== undefined && setWidth > 0) {
    if (projectReel.scrollLeft !== lastScroll) {
      offset = projectReel.scrollLeft;
    }
    const elapsed = Math.min(time - previousTime, 50) / 1000;
    const speed = Math.max(30, setWidth / 36);
    offset = (offset + speed * elapsed) % setWidth;
    projectReel.scrollLeft = offset;
    lastScroll = projectReel.scrollLeft;
  }
  previousTime = time;
  frame = requestAnimationFrame(advanceReel);
}

function updateReelMotion() {
  if (reducedMotion.matches || hovered || touching || projectReel.matches(":focus-within")) {
    cancelAnimationFrame(frame);
    frame = 0;
    previousTime = undefined;
  } else if (!frame) {
    offset = projectReel.scrollLeft;
    lastScroll = offset;
    frame = requestAnimationFrame(advanceReel);
  }
}

projectReel.addEventListener("pointerenter", (event) => {
  hovered = event.pointerType !== "touch";
  updateReelMotion();
});
projectReel.addEventListener("pointerleave", () => {
  hovered = false;
  updateReelMotion();
});
for (const eventName of ["touchstart", "touchend", "touchcancel"]) {
  projectReel.addEventListener(eventName, (event) => {
    touching = event.targetTouches.length > 0;
    updateReelMotion();
  }, { passive: true });
}
projectReel.addEventListener("focusin", updateReelMotion);
projectReel.addEventListener("focusout", () => queueMicrotask(updateReelMotion));
reducedMotion.addEventListener("change", updateReelMotion);
window.addEventListener("resize", () => {
  setWidth = projectSet.getBoundingClientRect().width;
});
updateReelMotion();

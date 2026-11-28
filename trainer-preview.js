const poseCanvas = document.querySelector("#pushup-pose");
const poseContext = poseCanvas.getContext("2d");

// Joint positions in the 1080 × 720 demonstration photograph.
const shoulder = [327, 430];
const elbow = [404, 457];
const wrist = [347, 554];
const hip = [546, 465];
const knee = [747, 479];
const ankle = [925, 480];

poseContext.lineCap = "round";
poseContext.lineJoin = "round";
poseContext.beginPath();
poseContext.moveTo(...wrist);
poseContext.lineTo(...elbow);
poseContext.lineTo(...shoulder);
poseContext.lineTo(...hip);
poseContext.lineTo(...knee);
poseContext.lineTo(...ankle);
poseContext.strokeStyle = "#102924";
poseContext.lineWidth = 8;
poseContext.stroke();
poseContext.strokeStyle = "#9df0d3";
poseContext.lineWidth = 4;
poseContext.stroke();

poseContext.fillStyle = "#b7fbe4";
poseContext.strokeStyle = "#143d33";
poseContext.lineWidth = 3;
for (const [x, y] of [shoulder, elbow, wrist, hip, knee, ankle]) {
  poseContext.beginPath();
  poseContext.arc(x, y, 8, 0, 2 * Math.PI);
  poseContext.fill();
  poseContext.stroke();
}

const trainerPreview = document.querySelector(".trainer-preview");
const trainerMenu = trainerPreview.querySelector(".trainer-menu");
const menuToggle = trainerMenu.querySelector("summary");
const viewButtons = trainerMenu.querySelectorAll("button");
const screenTitle = trainerPreview.querySelector(".trainer-screen-title");
const workout = trainerPreview.querySelector("#trainer-workout");
const workoutStatus = trainerPreview.querySelector(".trainer-status");

for (const button of viewButtons) {
  button.addEventListener("click", () => {
    const view = button.dataset.view;
    const showingResults = view === "results";
    trainerPreview.dataset.view = view;
    screenTitle.textContent = button.textContent;
    workout.hidden = showingResults;
    workoutStatus.hidden = !showingResults;
    for (const item of viewButtons) {
      item.setAttribute("aria-pressed", String(item === button));
    }
    trainerMenu.open = false;
    menuToggle.focus();
  });
}

trainerMenu.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && trainerMenu.open) {
    trainerMenu.open = false;
    menuToggle.focus();
  }
});

document.addEventListener("click", (event) => {
  if (trainerMenu.open && !trainerMenu.contains(event.target)) {
    trainerMenu.open = false;
  }
});

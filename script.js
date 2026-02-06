// Buttons
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const confirmBtn = document.getElementById("confirmBtn");

// Sections
const step1 = document.getElementById("step1");
const step2 = document.getElementById("step2");
const loading = document.getElementById("loading");
const final = document.getElementById("final");

// Inputs
const timeInput = document.getElementById("time");
const placeEat = document.getElementById("placeEat");
const placeDay = document.getElementById("placeDay");
const flowers = document.getElementById("flowers");

// Final text
const finalText = document.getElementById("finalText");

// Step 1: Yes clicked
yesBtn.addEventListener("click", () => {
  step1.classList.add("hidden");
  step2.classList.remove("hidden");
});

// Step 2: Confirm clicked
confirmBtn.addEventListener("click", () => {
  if (!timeInput.value || !placeEat.value || !placeDay.value || !flowers.value) {
    alert("Please fill in all the fields");
    return;
  }

  step2.classList.add("hidden");
  loading.classList.remove("hidden");

  setTimeout(() => {
    loading.classList.add("hidden");
    final.classList.remove("hidden");

    finalText.innerHTML = `
      Our date is set on February 14 at <b>${timeInput.value}</b>.<br>
      We'll eat at <b>${placeEat.value}</b>, spend the rest of the day at <b>${placeDay.value}</b>,<br>
      and the flowers you like are <b>${flowers.value}</b>.<br><br>
      Can't wait to be with you, I knew you would say yes!
    `;

    createCardHearts(20); // hearts inside final card
  }, 2500);
});

// No button playful hover
noBtn.addEventListener("mouseover", () => {
  noBtn.style.position = "absolute";
  noBtn.style.top = Math.random() * 80 + "%";
  noBtn.style.left = Math.random() * 80 + "%";
});

// Floating hearts inside final card
function createCardHearts(num) {
  const container = document.querySelector(".hearts-container");
  for (let i = 0; i < num; i++) {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.style.left = Math.random() * 100 + "%";
    heart.style.animationDuration = (3 + Math.random() * 2) + "s";
    heart.style.width = 10 + Math.random() * 15 + "px";
    heart.style.height = heart.style.width;
    container.appendChild(heart);
    setTimeout(() => heart.remove(), 5000);
  }
  setTimeout(() => createCardHearts(5), 500);
}

// ================================
// Full-page background hearts
function createFullBackgroundHearts(num) {
  const container = document.querySelector(".background-hearts");
  for (let i = 0; i < num; i++) {
    const heart = document.createElement("div");
    heart.classList.add("heart");

    // Random X and Y positions
    heart.style.left = Math.random() * 100 + "%";
    heart.style.top = Math.random() * 100 + "%";

    // Random size
    const size = 5 + Math.random() * 15;
    heart.style.width = size + "px";
    heart.style.height = size + "px";

    // Random animation duration
    heart.style.animationDuration = (5 + Math.random() * 10) + "s";

    container.appendChild(heart);

    // Remove and respawn
    setTimeout(() => {
      heart.remove();
      createFullBackgroundHearts(1);
    }, parseFloat(heart.style.animationDuration) * 1000);
  }
}

// Start full-page background hearts
createFullBackgroundHearts(50);

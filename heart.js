const container = document.getElementById("heart-container");

function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.innerHTML = "❤";

  // Random horizontal position
  heart.style.left = Math.random() * 100 + "vw";

  // Random size
  const size = Math.random() * 20 + 10;
  heart.style.fontSize = size + "px";

  // Random fall duration
  const duration = Math.random() * 3 + 4;
  heart.style.animationDuration = duration + "s";

  container.appendChild(heart);

  // Remove heart after animation
  setTimeout(() => {
    heart.remove();
  }, duration * 1000);
}

/* Create cluster continuously */
setInterval(() => {
  for (let i = 0; i < 6; i++) {
    createHeart();
  }
}, 300);

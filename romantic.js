// FLOATING HEART ANIMATION

const heartsContainer = document.getElementById("hearts");

function createHeart() {
  const heart = document.createElement("span");

  heart.classList.add("floating-heart");
  heart.innerHTML = "♥";

  heart.style.left = Math.random() * 100 + "%";
  heart.style.fontSize = 15 + Math.random() * 25 + "px";
  heart.style.animationDuration = 5 + Math.random() * 5 + "s";

  heartsContainer.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 10000);
}

setInterval(createHeart, 700);

// SURPRISE BUTTON

const loveButton = document.getElementById("loveButton");
const surpriseMessage = document.getElementById("surpriseMessage");

loveButton.addEventListener("click", () => {
  surpriseMessage.style.display = "block";

  loveButton.textContent = "You Are Special ❤️";

  loveButton.disabled = true;
});

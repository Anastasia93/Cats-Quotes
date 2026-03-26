const moodTitle = document.getElementById("mood-title");
const moodDescription = document.getElementById("mood-description");
const catImage = document.getElementById("cat-image");
const buttons = document.querySelectorAll("button");

const moods = {
  default: {
    title: "Current mood: Waiting for CI to pass",
    description: "Productivity level: emotionally available, technically uncertain."
  },
  bug: {
    title: "Current mood: Found a bug 5 minutes before demo",
    description: "Confidence level: dropping faster than the stack trace."
  },
  deploy: {
    title: "Build status: suspiciously green. Noone is breathing now!",
    description: "This feature was tested emotionally"
  },
  meeting: {
    title: "Current mood: Fourth meeting of the day",
    description: "Still smiling, but internally loading a screenshot of a screaming cat."
  }
};

function loadNewCat() {
  const cacheBreaker = new Date().getTime();
  catImage.src = `https://cataas.com/cat/gif?width=400&height=300&t=${cacheBreaker}`;
}

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const mood = button.dataset.mood;
    moodTitle.textContent = moods[mood].title;
    moodDescription.textContent = moods[mood].description;
    loadNewCat();
  });
});
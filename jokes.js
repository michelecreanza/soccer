const getJokeButton = document.querySelector("#getJoke");
const statusMessage = document.querySelector("#status");
const jokeCard = document.querySelector("#joke");

function addText(parent, tagName, className, text) {
  const element = document.createElement(tagName);
  if (className) element.className = className;
  element.textContent = text;
  parent.append(element);
  return element;
}

function displayJoke(data) {
  jokeCard.replaceChildren();
  addText(jokeCard, "p", "joke-meta", data.type || "Random joke");
  addText(jokeCard, "p", "joke-text", data.setup || "No joke text was returned.");
  addText(jokeCard, "p", "joke-text delivery", data.punchline || "");
}

async function loadJoke() {
  getJokeButton.disabled = true;
  statusMessage.textContent = "Finding a joke…";

  try {
    const response = await fetch("https://mccalcio-app.netlify.app/api/jokes");
    const data = await response.json();

    if (!response.ok || data.error) {
      throw new Error(data.message || data.error || "Official Joke API could not return a joke.");
    }

    displayJoke(data);
    statusMessage.textContent = "Here you go!";
  } catch (error) {
    jokeCard.replaceChildren();
    addText(jokeCard, "p", "joke-meta", "Could not load a joke");
    addText(jokeCard, "p", "joke-text", error.message);
    statusMessage.textContent = "Please try again in a moment.";
  } finally {
    getJokeButton.disabled = false;
  }
}

getJokeButton.addEventListener("click", loadJoke);

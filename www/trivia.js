const triviaForm = document.querySelector("#triviaForm");
const amountSelect = document.querySelector("#amount");
const difficultySelect = document.querySelector("#difficulty");
const loadQuestionsButton = document.querySelector("#loadQuestions");
const triviaStatus = document.querySelector("#status");
const questionsContainer = document.querySelector("#questions");

function decodeHtml(value) {
  const textarea = document.createElement("textarea");
  textarea.innerHTML = value;
  return textarea.value;
}

function shuffle(items) {
  const shuffled = [...items];
  for (let i = shuffled.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function renderQuestion(question, index) {
  const card = document.createElement("article");
  card.className = "question-card";
  const title = document.createElement("h2");
  title.className = "question-title";
  title.textContent = `${index + 1}. ${decodeHtml(question.question)}`;
  card.append(title);

  const answers = document.createElement("div");
  answers.className = "answers";
  const feedback = document.createElement("p");
  feedback.className = "feedback";
  feedback.setAttribute("aria-live", "polite");
  const correctAnswer = decodeHtml(question.correct_answer);

  for (const answer of shuffle([...question.incorrect_answers, question.correct_answer]).map(decodeHtml)) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "answer";
    button.textContent = answer;
    button.addEventListener("click", () => {
      for (const option of answers.querySelectorAll("button")) {
        option.disabled = true;
        if (option.textContent === correctAnswer) option.classList.add("correct");
      }
      if (answer === correctAnswer) {
        feedback.textContent = "Correct!";
      } else {
        button.classList.add("incorrect");
        feedback.textContent = `Not quite. Correct answer: ${correctAnswer}`;
      }
    }, { once: true });
    answers.append(button);
  }

  card.append(answers, feedback);
  return card;
}

triviaForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  loadQuestionsButton.disabled = true;
  triviaStatus.textContent = "Loading questions…";
  questionsContainer.replaceChildren();

  try {
    const params = new URLSearchParams({ amount: amountSelect.value, difficulty: difficultySelect.value });
    const response = await fetch(`https://mccalcio-app.netlify.app/api/trivia?${params}`);
    const data = await response.json();
    if (!response.ok || data.error) {
      throw new Error(data.error || `Open Trivia Database returned code ${data.response_code}.`);
    }
    if (!data.results?.length) throw new Error("No questions were returned. Try another difficulty or amount.");

    const fragment = document.createDocumentFragment();
    data.results.forEach((question, index) => fragment.append(renderQuestion(question, index)));
    questionsContainer.append(fragment);
    triviaStatus.textContent = `${data.results.length} questions loaded.`;
  } catch (error) {
    triviaStatus.textContent = `Could not load questions: ${error.message}`;
  } finally {
    loadQuestionsButton.disabled = false;
  }
});

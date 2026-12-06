const checkForm = document.querySelector("#checkForm");
const textInput = document.querySelector("#text");
const checkButton = document.querySelector("#checkButton");
const statusElement = document.querySelector("#status");
const issuesElement = document.querySelector("#issues");

function renderIssue(match) {
  const item = document.createElement("article");
  item.className = "issue";
  const start = Math.max(0, match.offset || 0);
  const length = Math.max(0, match.length || 0);
  const found = textInput.value.slice(start, start + length);
  const issueText = document.createElement("p");
  issueText.className = "issue-text";
  issueText.textContent = found ? `“${found}”` : "Writing suggestion";
  item.append(issueText);

  const message = document.createElement("p");
  message.className = "issue-message";
  message.textContent = match.message || "Review this passage.";
  item.append(message);

  const suggestions = (match.replacements || []).slice(0, 4).map(({ value }) => value).filter(Boolean);
  if (suggestions.length) {
    const replacement = document.createElement("p");
    replacement.className = "issue-replacements";
    replacement.textContent = `Suggestions: ${suggestions.join(", ")}`;
    item.append(replacement);
  }
  return item;
}

checkForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  checkButton.disabled = true;
  issuesElement.replaceChildren();
  statusElement.textContent = "Checking text…";

  try {
    const response = await fetch("https://mccalcio-app.netlify.app/api/languagetool/check", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ text: textInput.value, language: document.querySelector("#language").value })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || data.error || "LanguageTool could not check this text.");

    const matches = Array.isArray(data.matches) ? data.matches : [];
    if (!matches.length) {
      statusElement.textContent = "No suggestions found.";
      return;
    }
    const fragment = document.createDocumentFragment();
    matches.forEach((match) => fragment.append(renderIssue(match)));
    issuesElement.append(fragment);
    statusElement.textContent = `${matches.length} suggestion${matches.length === 1 ? "" : "s"} found${data.language?.name ? ` · ${data.language.name}` : ""}.`;
  } catch (error) {
    statusElement.textContent = error.message;
  } finally {
    checkButton.disabled = false;
  }
});

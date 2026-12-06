const searchForm = document.querySelector("#searchForm");
const termsInput = document.querySelector("#terms");
const searchButton = document.querySelector("#searchButton");
const status = document.querySelector("#status");
const results = document.querySelector("#results");

searchForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const terms = termsInput.value.trim();
  if (terms.length < 2) return;

  searchButton.disabled = true;
  status.textContent = "Searching NCBI gene records…";
  results.replaceChildren();

  try {
    const response = await fetch(`https://mccalcio-app.netlify.app/api/gene-search?terms=${encodeURIComponent(terms)}`);
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Gene search failed.");

    const ids = Array.isArray(data[1]) ? data[1] : [];
    const rows = Array.isArray(data[3]) ? data[3] : [];
    if (!rows.length) {
      status.textContent = "No matching genes found.";
      return;
    }

    rows.forEach((row, index) => {
      const [chromosome, symbol, description, type] = row;
      const card = document.createElement("article");
      card.className = "gene";
      const heading = document.createElement("h2");
      heading.textContent = `${symbol || "Unknown gene"} — ${description || "No description"}`;
      card.append(heading);
      const metadata = document.createElement("p");
      metadata.className = "gene-meta";
      metadata.textContent = `NCBI Gene ID: ${ids[index] || "Unavailable"} · Chromosome: ${chromosome || "Unknown"} · Type: ${type || "Unknown"}`;
      card.append(metadata);
      results.append(card);
    });

    status.textContent = `${data[0] || rows.length} matching gene${data[0] === 1 ? "" : "s"}.`;
  } catch (error) {
    status.textContent = error.message || "Could not load gene records.";
  } finally {
    searchButton.disabled = false;
  }
});

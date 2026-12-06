const searchInput = document.querySelector("#search");
const reloadButton = document.querySelector("#reload");
const statusElement = document.querySelector("#status");
const resultsElement = document.querySelector("#results");
let apiEntries = [];

function safeLink(value, label) {
  if (typeof value !== "string") return null;
  try {
    const url = new URL(value);
    if (!["http:", "https:"].includes(url.protocol)) return null;
    const link = document.createElement("a");
    link.href = url.href;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = label || url.href;
    return link;
  } catch {
    return null;
  }
}

function renderEntries() {
  const query = searchInput.value.trim().toLowerCase();
  const filtered = apiEntries.filter(({ id, info, version }) =>
    `${id} ${info.title || ""} ${info.description || ""} ${info.contact?.name || ""} ${version}`.toLowerCase().includes(query)
  );

  resultsElement.replaceChildren();
  const fragment = document.createDocumentFragment();
  for (const { id, info, version, swaggerUrl } of filtered) {
    const card = document.createElement("details");
    card.className = "api-card";
    const summary = document.createElement("summary");
    const heading = document.createElement("div");
    const title = document.createElement("div");
    title.className = "api-title";
    title.textContent = info.title || id;
    const provider = document.createElement("div");
    provider.className = "api-provider";
    provider.textContent = id;
    heading.append(title, provider);
    const versionLabel = document.createElement("span");
    versionLabel.className = "api-version";
    versionLabel.textContent = `v${version}`;
    summary.append(heading, versionLabel);

    const details = document.createElement("div");
    details.className = "api-details";
    if (info.description) {
      const description = document.createElement("p");
      description.textContent = info.description;
      details.append(description);
    }
    for (const [label, value] of [["Terms", info.termsOfService], ["Contact", info.contact?.name], ["Email", info.contact?.email], ["License", info.license?.name]]) {
      if (!value) continue;
      const line = document.createElement("p");
      line.textContent = `${label}: ${value}`;
      details.append(line);
    }
    const specLink = safeLink(swaggerUrl, "Open API specification");
    if (specLink) {
      const line = document.createElement("p");
      line.append(specLink);
      details.append(line);
    }
    card.append(summary, details);
    fragment.append(card);
  }
  resultsElement.append(fragment);
  statusElement.textContent = `${filtered.length.toLocaleString()} of ${apiEntries.length.toLocaleString()} APIs shown.`;
}

async function loadDirectory() {
  reloadButton.disabled = true;
  statusElement.textContent = "Loading the API catalog…";
  try {
    const response = await fetch("https://mccalcio-app.netlify.app/api/apis-guru");
    const data = await response.json();
    if (!response.ok || data.error) throw new Error(data.message || data.error || "Unable to load the catalog.");

    apiEntries = Object.entries(data).map(([id, api]) => {
      const versions = api.versions || {};
      const version = api.preferred || Object.keys(versions).sort().at(-1);
      const entry = versions[version] || {};
      return { id, info: entry.info || {}, version: version || "unknown", swaggerUrl: entry.swaggerUrl || entry.swaggerUrl || "" };
    }).filter(({ info }) => info && Object.keys(info).length);
    searchInput.disabled = false;
    renderEntries();
  } catch (error) {
    statusElement.textContent = `Could not load APIs.guru: ${error.message}`;
  } finally {
    reloadButton.disabled = false;
  }
}

searchInput.addEventListener("input", renderEntries);
reloadButton.addEventListener("click", loadDirectory);

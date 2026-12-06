const form = document.querySelector("#convertForm");
const amountInput = document.querySelector("#amount");
const fromSelect = document.querySelector("#fromCurrency");
const toSelect = document.querySelector("#toCurrency");
const convertButton = document.querySelector("#convertButton");
const statusElement = document.querySelector("#status");
const convertedElement = document.querySelector("#converted");
const rateElement = document.querySelector("#rate");
let cachedBase = "";
let cachedRates = {};
let lastUpdated = "";

async function getRates(base) {
  if (cachedBase === base && Object.keys(cachedRates).length) return;
  const response = await fetch(`https://mccalcio-app.netlify.app/api/exchange-rates/${encodeURIComponent(base)}`);
  const data = await response.json();
  if (!response.ok || data.result === "error") throw new Error(data.error || data["error-type"] || "Could not load exchange rates.");
  cachedBase = base;
  cachedRates = data.rates || {};
  lastUpdated = data.time_last_update_utc || data.date || "";

  const selectedTo = toSelect.value;
  const currencies = Object.keys(cachedRates).sort();
  const options = document.createDocumentFragment();
  currencies.forEach((code) => {
    const option = document.createElement("option");
    option.value = code;
    option.textContent = code;
    options.append(option);
  });
  toSelect.replaceChildren(options);
  toSelect.value = currencies.includes(selectedTo) ? selectedTo : currencies.includes("EUR") ? "EUR" : currencies[0];
}

async function convert() {
  const amount = Number(amountInput.value);
  if (!Number.isFinite(amount) || amount < 0) throw new Error("Enter a valid amount.");
  const from = fromSelect.value;
  const to = toSelect.value;
  await getRates(from);
  const rate = cachedRates[to];
  if (!Number.isFinite(rate)) throw new Error(`No exchange rate is available for ${to}.`);
  convertedElement.textContent = `${new Intl.NumberFormat(undefined, { style: "currency", currency: to }).format(amount * rate)}`;
  rateElement.textContent = `1 ${from} = ${new Intl.NumberFormat(undefined, { maximumSignificantDigits: 8 }).format(rate)} ${to}${lastUpdated ? ` · Updated ${lastUpdated}` : ""}`;
  statusElement.textContent = "Conversion complete.";
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  convertButton.disabled = true;
  statusElement.textContent = "Loading exchange rate…";
  convertedElement.textContent = "";
  rateElement.textContent = "";
  try {
    await convert();
  } catch (error) {
    statusElement.textContent = error.message;
  } finally {
    convertButton.disabled = false;
  }
});

fromSelect.addEventListener("change", () => {
  cachedBase = "";
  form.requestSubmit();
});

form.requestSubmit();

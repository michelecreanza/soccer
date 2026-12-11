require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();

app.use(cors());

const API_PAGE_SIZE = 500;
const PERSON_MATCH_PAGE_SIZE = 100;
const PLAYER_SEARCH_COMPETITIONS = ["SA", "PL", "BL1", "PD", "FL1", "CL"];
const PLAYER_SEARCH_CACHE_TTL_MS = 15 * 60 * 1000;
let playerSearchCache = null;
let playerSearchPromise = null;

async function loadPlayerSearchIndex() {
  if (playerSearchCache && Date.now() - playerSearchCache.createdAt < PLAYER_SEARCH_CACHE_TTL_MS) {
    return playerSearchCache.players;
  }

  if (!playerSearchPromise) {
    playerSearchPromise = Promise.all(PLAYER_SEARCH_COMPETITIONS.map(async competition => {
      const result = await fetchAllPages(
        `https://api.football-data.org/v4/competitions/${competition}/teams`,
        "teams"
      );
      if (result.status !== 200) {
        throw Object.assign(new Error(`Player search failed for ${competition}.`), {
          status: result.status,
          data: result.data
        });
      }
      return result.data.teams || [];
    })).then(responses => {
      const playersById = new Map();
      responses.flat().forEach(team => {
        (team.squad || []).forEach(player => {
          if (player.id != null && !playersById.has(player.id)) {
            playersById.set(player.id, {
              player,
              team: {
                id: team.id,
                name: team.name,
                shortName: team.shortName,
                crest: team.crest
              }
            });
          }
        });
      });
      playerSearchCache = {
        createdAt: Date.now(),
        players: [...playersById.values()]
      };
      return playerSearchCache.players;
    }).finally(() => {
      playerSearchPromise = null;
    });
  }

  return playerSearchPromise;
}

async function fetchAllPages(endpoint, collectionName, pageSize = API_PAGE_SIZE) {
  let offset = 0;
  let firstPage = null;
  let expectedCount = null;
  const collected = [];

  while (true) {
    const pageUrl = new URL(endpoint);
    pageUrl.searchParams.set("limit", String(pageSize));
    if (offset > 0) pageUrl.searchParams.set("offset", String(offset));
    const response = await fetch(pageUrl, {
      headers: { "X-Auth-Token": process.env.API_KEY }
    });
    const page = await response.json();
    if (!response.ok) return { status: response.status, data: page };

    if (!firstPage) firstPage = page;
    const pageItems = Array.isArray(page[collectionName]) ? page[collectionName] : [];
    if (expectedCount === null) {
      const count = page.resultSet?.count ?? page.count;
      expectedCount = Number.isFinite(Number(count)) ? Number(count) : null;
    }
    collected.push(...pageItems);
    if (!pageItems.length || (expectedCount !== null && collected.length >= expectedCount)) break;
    offset += pageItems.length;
  }

  firstPage[collectionName] = collected;
  firstPage.filters = { ...firstPage.filters, limit: pageSize, offset: 0 };
  if (firstPage.resultSet) firstPage.resultSet.count = collected.length;
  if (collectionName === "teams") firstPage.count = collected.length;
  return { status: 200, data: firstPage };
}

// 👇 serve app.js as static file (optional but recommended)
app.get("/app.js", (req, res) => {
  res.sendFile(path.join(__dirname, "app.js"));
});

// 👇 homepage route
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

// Serve the bundled .html pages directly during local npm start.
for (const file of [
  "index.html", "jokes.html", "qr-code.html", "api-directory.html",
  "writing-checker.html", "currency-converter.html", "trivia.html",
  "gene-lookup.html"
]) {
  app.get("/" + file, (req, res) => {
    res.sendFile(path.join(__dirname, file));
  });
}

app.get("/jokes", (req, res) => {
  res.sendFile(path.join(__dirname, "jokes.html"));
});

app.get("/jokes.js", (req, res) => {
  res.sendFile(path.join(__dirname, "jokes.js"));
});

app.get("/qr-code", (req, res) => {
  res.sendFile(path.join(__dirname, "qr-code.html"));
});

app.get("/qr-code.js", (req, res) => {
  res.sendFile(path.join(__dirname, "qr-code.js"));
});

app.get("/api-directory", (req, res) => {
  res.sendFile(path.join(__dirname, "api-directory.html"));
});

app.get("/api-directory.js", (req, res) => {
  res.sendFile(path.join(__dirname, "api-directory.js"));
});

app.get("/gene-lookup", (req, res) => {
  res.sendFile(path.join(__dirname, "gene-lookup.html"));
});

app.get("/gene-lookup.js", (req, res) => {
  res.sendFile(path.join(__dirname, "gene-lookup.js"));
});

app.get("/api/gene-search", async (req, res) => {
  const terms = typeof req.query.terms === "string" ? req.query.terms.trim() : "";
  if (terms.length < 2 || terms.length > 100) {
    return res.status(400).json({ error: "Enter 2 to 100 characters to search." });
  }

  try {
    const url = new URL("https://clinicaltables.nlm.nih.gov/api/ncbi_genes/v3/search");
    url.searchParams.set("terms", terms);
    url.searchParams.set("count", "30");
    url.searchParams.set("df", "chromosome,Symbol,description,type_of_gene");
    url.searchParams.set("cf", "GeneID");
    const response = await fetch(url);
    const data = await response.json();
    if (!response.ok) return res.status(response.status).json(data);
    res.json(data);
  } catch (err) {
    res.status(502).json({ error: "Could not reach the NLM gene search service.", message: err.message });
  }
});

app.get("/writing-checker", (req, res) => {
  res.sendFile(path.join(__dirname, "writing-checker.html"));
});

app.get("/writing-checker.js", (req, res) => {
  res.sendFile(path.join(__dirname, "writing-checker.js"));
});

app.post("/api/languagetool/check", express.urlencoded({ extended: false, limit: "200kb" }), async (req, res) => {
  const text = typeof req.body.text === "string" ? req.body.text : "";
  const language = typeof req.body.language === "string" ? req.body.language : "en-US";
  if (!text.trim()) return res.status(400).json({ error: "Enter text to check." });
  if (text.length > 20000) return res.status(413).json({ error: "Text must be 20,000 characters or fewer." });
  if (!/^(auto|[a-z]{2,3}(?:-[A-Za-z0-9-]+)?)$/.test(language)) {
    return res.status(400).json({ error: "Choose a valid language code." });
  }

  try {
    const body = new URLSearchParams({ text, language });
    const response = await fetch("https://api.languagetool.org/v2/check", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body
    });
    const data = await response.json();
    if (!response.ok) return res.status(response.status).json(data);
    res.json(data);
  } catch (err) {
    res.status(502).json({ error: "Could not reach LanguageTool.", message: err.message });
  }
});

app.get("/currency-converter", (req, res) => {
  res.sendFile(path.join(__dirname, "currency-converter.html"));
});

app.get("/currency-converter.js", (req, res) => {
  res.sendFile(path.join(__dirname, "currency-converter.js"));
});

app.get("/api/exchange-rates/:base", async (req, res) => {
  const base = req.params.base.toUpperCase();
  if (!/^[A-Z]{3}$/.test(base)) {
    return res.status(400).json({ error: "Currency code must be three letters." });
  }

  try {
    const response = await fetch(`https://api.exchangerate-api.com/v4/latest/${base}`);
    const data = await response.json();
    if (!response.ok) return res.status(response.status).json(data);
    res.json(data);
  } catch (err) {
    res.status(502).json({ error: "Could not load exchange rates.", message: err.message });
  }
});

app.get("/api/apis-guru", async (req, res) => {
  try {
    const response = await fetch("https://api.apis.guru/v2/list.json");
    const data = await response.json();
    if (!response.ok) return res.status(response.status).json(data);

    // The source catalog includes full OpenAPI documents and exceeds Netlify's
    // function response limit. The directory UI only needs compact metadata.
    const catalog = {};
    for (const [id, api] of Object.entries(data)) {
      const versions = api.versions || {};
      const version = api.preferred && versions[api.preferred]
        ? api.preferred
        : Object.keys(versions).sort().at(-1);
      const entry = versions[version] || {};
      const sourceInfo = entry.info || {};
      if (!Object.keys(sourceInfo).length) continue;

      catalog[id] = {
        preferred: version,
        versions: {
          [version]: {
            info: {
              title: String(sourceInfo.title || id).slice(0, 180),
              description: String(sourceInfo.description || "").slice(0, 240),
              termsOfService: String(sourceInfo.termsOfService || "").slice(0, 240),
              contact: {
                name: String(sourceInfo.contact?.name || "").slice(0, 120),
                email: String(sourceInfo.contact?.email || "").slice(0, 160)
              },
              license: {
                name: String(sourceInfo.license?.name || "").slice(0, 120)
              }
            },
            swaggerUrl: String(entry.swaggerUrl || "").slice(0, 400)
          }
        }
      };
    }

    res.json(catalog);
  } catch (err) {
    res.status(502).json({ error: "Could not load the APIs.guru directory.", message: err.message });
  }
});

app.get("/api/jokes", async (req, res) => {
  try {
    const response = await fetch("https://v2.jokeapi.dev/joke/Any?type=twopart&safe-mode");
    const contentType = response.headers.get("content-type") || "";
    if (!response.ok || !contentType.includes("application/json")) {
      return res.status(502).json({ error: "The joke service is temporarily unavailable." });
    }

    const joke = await response.json();
    if (joke.error || typeof joke.setup !== "string" || typeof joke.delivery !== "string") {
      return res.status(502).json({ error: "The joke service did not return a usable joke." });
    }

    res.json({
      type: joke.category || "Random joke",
      setup: joke.setup,
      punchline: joke.delivery
    });
  } catch {
    res.status(502).json({ error: "Could not reach the joke service." });
  }
});

app.get("/trivia", (req, res) => {
  res.sendFile(path.join(__dirname, "trivia.html"));
});

app.get("/trivia.js", (req, res) => {
  res.sendFile(path.join(__dirname, "trivia.js"));
});

app.get("/api/trivia", async (req, res) => {
  const amount = Math.min(50, Math.max(1, Number.parseInt(req.query.amount, 10) || 10));
  const difficulty = ["easy", "medium", "hard"].includes(req.query.difficulty) ? req.query.difficulty : "easy";

  try {
    const url = new URL("https://opentdb.com/api.php");
    url.searchParams.set("amount", String(amount));
    url.searchParams.set("category", "17");
    url.searchParams.set("difficulty", difficulty);
    const response = await fetch(url);
    const data = await response.json();
    if (!response.ok || data.response_code !== 0) {
      return res.status(response.ok ? 502 : response.status).json(data);
    }
    res.json(data);
  } catch (err) {
    res.status(502).json({ error: "Could not reach Open Trivia Database.", message: err.message });
  }
});


// API route
app.get("/api/matches", async (req, res) => {
  try {
    const result = await fetchAllPages("https://api.football-data.org/v4/teams/109/matches", "matches");
    res.status(result.status).json(result.data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Matches in which a selected player scored (the API filters by event type).
app.get("/api/person/:personId/goal-matches", async (req, res) => {
  const personId = req.params.personId;
  if (!/^\d+$/.test(personId)) {
    return res.status(400).json({ error: "Person ID must be numeric." });
  }
  try {
    const result = await fetchAllPages(
      `https://api.football-data.org/v4/persons/${personId}/matches?e=GOAL`,
      "matches",
      PERSON_MATCH_PAGE_SIZE
    );
    res.status(result.status).json(result.data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/api/player-search", async (req, res) => {
  const query = String(req.query.q || "").trim();
  if (query.length < 2 || query.length > 100) {
    return res.status(400).json({ error: "Enter 2 to 100 characters to search." });
  }

  const normalize = value => String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
  const term = normalize(query);

  try {
    const players = await loadPlayerSearchIndex();
    const results = players.filter(({ player }) => [
      player.name,
      player.firstName,
      player.lastName,
      [player.firstName, player.lastName].filter(Boolean).join(" ")
    ].map(normalize).some(name => name.includes(term)));

    res.json({ results });
  } catch (err) {
    if (err.status === 429) {
      return res.status(429).json({
        error: "Player search is temporarily unavailable because the API request limit was reached. Please try again in a minute."
      });
    }
    if (err.status === 403) {
      return res.status(403).json({
        error: "All-league player search requires a football-data.org plan that includes team squad data."
      });
    }
    if (err.status) return res.status(err.status).json(err.data);
    res.status(502).json({ error: "Could not search player profiles.", message: err.message });
  }
});

app.get("/api/person/272213/matches", async (req, res) => {
  try {
    const result = await fetchAllPages(
      "https://api.football-data.org/v4/persons/272213/matches",
      "matches",
      PERSON_MATCH_PAGE_SIZE
    );
    res.status(result.status).json(result.data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/api/person/272213/sub-out-matches", async (req, res) => {
  try {
    const result = await fetchAllPages(
      "https://api.football-data.org/v4/persons/272213/matches?e=SUB_OUT",
      "matches",
      PERSON_MATCH_PAGE_SIZE
    );
    res.status(result.status).json(result.data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/api/person/:personId/all-matches", async (req, res) => {
  const personId = req.params.personId;
  if (!/^\d+$/.test(personId)) {
    return res.status(400).json({ error: "Person ID must be numeric." });
  }
  try {
    const result = await fetchAllPages(
      `https://api.football-data.org/v4/persons/${personId}/matches`,
      "matches",
      PERSON_MATCH_PAGE_SIZE
    );
    res.status(result.status).json(result.data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});





app.get("/api/standings", async (req, res) => {
  try {
    const response = await fetch(
      "https://api.football-data.org/v4/competitions/SA/standings?standingType=TOTAL",
      {
        headers: {
          "X-Auth-Token": process.env.API_KEY
        }
      }
    );

    const data = await response.json();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});




app.get("/api/sa-matches", async (req, res) => {
  try {
    const result = await fetchAllPages("https://api.football-data.org/v4/competitions/SA/matches", "matches");
    res.status(result.status).json(result.data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});



app.get("/api/live", async (req, res) => {
  try {
    const teamId = req.params.id;

    const result = await fetchAllPages("https://api.football-data.org/v4/matches", "matches");
    res.status(result.status).json(result.data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});






app.get("/api/scorers", async (req, res) => {
  try {
    const result = await fetchAllPages("https://api.football-data.org/v4/competitions/SA/scorers", "scorers");
    res.status(result.status).json(result.data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


app.get("/api/cl-matches", async (req, res) => {
  try {
    const result = await fetchAllPages("https://api.football-data.org/v4/competitions/CL/matches", "matches");
    res.status(result.status).json(result.data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});




app.get("/api/wc", async (req, res) => {
  try {
    const result = await fetchAllPages("https://api.football-data.org/v4/competitions/WC/matches", "matches");
    res.status(result.status).json(result.data);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


app.get("/api/wc-standings", async (req, res) => {
  try {
    const response = await fetch(
      "https://api.football-data.org/v4/competitions/WC/standings?standingType=TOTAL",
      {
        headers: {
          "X-Auth-Token": process.env.API_KEY
        
        }
      }
    );

    const data = await response.json();
    res.json(data);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});



app.get("/api/cl-standings", async (req, res) => {
  try {
    const response = await fetch(
      "https://api.football-data.org/v4/competitions/CL/standings?standingType=TOTAL",
      {
        headers: {
          "X-Auth-Token": process.env.API_KEY
        
        }
      }
    );
    const data = await response.json();
    res.json(data);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});





app.get("/api/cl-scorers", async (req, res) => {
  try {
    const result = await fetchAllPages("https://api.football-data.org/v4/competitions/CL/scorers", "scorers");
    res.status(result.status).json(result.data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});








app.get("/api/wc-scorers", async (req, res) => {
  try {
    const result = await fetchAllPages("https://api.football-data.org/v4/competitions/WC/scorers", "scorers");
    res.status(result.status).json(result.data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});






app.get("/api/team/:id", async (req, res) => {
  try {
    const response = await fetch(
      `https://api.football-data.org/v4/teams/${req.params.id}`,
      {
        headers: {
          "X-Auth-Token": process.env.API_KEY
        }
      }
    );

    const data = await response.json();
    res.json(data);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});



app.get("/api/all-teams", async (req, res) => {
  try {
    const result = await fetchAllPages("https://api.football-data.org/v4/teams", "teams");
    res.status(result.status).json(result.data);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/api/competitions/BL1/teams", async (req, res) => {
  try {
    const result = await fetchAllPages("https://api.football-data.org/v4/competitions/BL1/teams", "teams");
    res.status(result.status).json(result.data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/api/competition-teams/:code", async (req, res) => {
  const supportedCompetitions = new Set(["SA", "PD", "PL", "FL1"]);
  const code = req.params.code.toUpperCase();
  if (!supportedCompetitions.has(code)) {
    return res.status(400).json({ error: "Unsupported competition code." });
  }
  try {
    const result = await fetchAllPages(`https://api.football-data.org/v4/competitions/${code}/teams`, "teams");
    res.status(result.status).json(result.data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/api/competition/:code/:resource", async (req, res) => {
  const competitions = new Set(["WC", "PL", "BSA", "DED", "ELC", "CL", "PD", "SA", "EC", "PPL", "FL1", "CLI", "BL1", "EL"]);
  const resources = new Set(["matches", "standings", "scorers"]);
  const code = req.params.code.toUpperCase();
  const resource = req.params.resource.toLowerCase();
  if (!competitions.has(code) || !resources.has(resource)) {
    return res.status(400).json({ error: "Unsupported competition or resource." });
  }
  try {
    if (resource === "matches" || resource === "scorers") {
      const result = await fetchAllPages(
        `https://api.football-data.org/v4/competitions/${code}/${resource}`,
        resource
      );
      return res.status(result.status).json(result.data);
    }
    const suffix = resource === "standings" ? "?standingType=TOTAL" : "";
    const response = await fetch(
      `https://api.football-data.org/v4/competitions/${code}/${resource}${suffix}`,
      { headers: { "X-Auth-Token": process.env.API_KEY } }
    );
    const data = await response.json();
    if (!response.ok) return res.status(response.status).json(data);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/api/team-lookup", async (req, res) => {
  const code = String(req.query.competition || "").toUpperCase();
  const searchName = String(req.query.name || "").trim();
  const supportedCompetitions = new Set(["SA", "BL1", "PD", "PL", "FL1"]);
  if (!supportedCompetitions.has(code) || !searchName) {
    return res.status(400).json({ error: "Provide a supported competition and team name." });
  }

  const normalize = value => String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
  try {
    const result = await fetchAllPages(
      `https://api.football-data.org/v4/competitions/${code}/teams`,
      "teams"
    );
    if (result.status !== 200) return res.status(result.status).json(result.data);

    const term = normalize(searchName);
    const team = (result.data.teams || []).find(item =>
      [item.name, item.shortName].some(value => normalize(value) === term || normalize(value).includes(term))
    );
    if (!team) return res.status(404).json({ error: `Could not find ${searchName} in ${code} team data.` });

    const teamResponse = await fetch(
      `https://api.football-data.org/v4/teams/${team.id}`,
      { headers: { "X-Auth-Token": process.env.API_KEY } }
    );
    const teamData = await teamResponse.json();
    if (!teamResponse.ok) return res.status(teamResponse.status).json(teamData);
    res.json(teamData);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/api/trends", async (req, res) => {
  try {
    const date = req.query.date || "2026-12-06";
    const response = await fetch(
      `https://api.football-data.org/v4/trends/?date=${encodeURIComponent(date)}`,
      { headers: { "X-Auth-Token": process.env.API_KEY } }
    );
    const data = await response.json();
    if (!response.ok) {
      return res.status(response.status).json(data);
    }
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});



app.get("/api/team/RealMadrid/:id", async (req, res) => {
  try {
    const response = await fetch(
      `https://api.football-data.org/v4/teams/${req.params.id}`,
      {
        headers: {
          "X-Auth-Token": process.env.API_KEY
        }
      }
    );

    const data = await response.json();
    res.json(data);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});



app.get("/api/team/Liverpool/:id", async (req, res) => {
  try {
    const response = await fetch(
      `https://api.football-data.org/v4/teams/${req.params.id}`,
      {
        headers: {
          "X-Auth-Token": process.env.API_KEY
        }
      }
    );

    const data = await response.json();
    res.json(data);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});






app.get("/api/player/:id", async (req, res) => {
  try {
    const id = req.params.id;
    if (!/^\d+$/.test(id)) {
      return res.status(400).json({ error: "Player ID must be numeric." });
    }

    const response = await fetch(
      `https://api.football-data.org/v4/persons/${id}`,
      {
        headers: {
          "X-Auth-Token": process.env.API_KEY
        }
      }
    );

    const data = await response.json();
    if (!response.ok) {
      return res.status(response.status).json(data);
    }
    res.json(data);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});







app.get("/api/pl-matches", async (req, res) => {
  try {
    const result = await fetchAllPages("https://api.football-data.org/v4/competitions/PL/matches", "matches");
    res.status(result.status).json(result.data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});






app.get("/api/ec-matches", async (req, res) => {
  try {
    const result = await fetchAllPages("https://api.football-data.org/v4/competitions/EC/matches", "matches");
    res.status(result.status).json(result.data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/api/el-matches", async (req, res) => {
  try {
    const result = await fetchAllPages("https://api.football-data.org/v4/competitions/EL/matches", "matches");
    res.status(result.status).json(result.data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});



app.get("/api/ec-standings", async (req, res) => {
  try {
    const response = await fetch(
      "https://api.football-data.org/v4/competitions/EC/standings?standingType=TOTAL",
      {
        headers: {
          "X-Auth-Token": process.env.API_KEY
        
        }
      }
    );

    const data = await response.json();
    res.json(data);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


app.get("/api/plstandings", async (req, res) => {
  try {
    const response = await fetch(
      "https://api.football-data.org/v4/competitions/PL/standings?standingType=TOTAL",
      {
        headers: {
          "X-Auth-Token": process.env.API_KEY
        }
      }
    );

    const data = await response.json();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/api/pd-standings", async (req, res) => {
  try {
    const response = await fetch(
      "https://api.football-data.org/v4/competitions/PD/standings?standingType=TOTAL",
      {
        headers: {
          "X-Auth-Token": process.env.API_KEY
        }
      }
    );

    const data = await response.json();
    if (!response.ok) {
      return res.status(response.status).json(data);
    }
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/api/areas/:id", async (req, res) => {
  try {
    const areaId = req.params.id;
    if (!/^\d+$/.test(areaId)) {
      return res.status(400).json({ error: "Area ID must be numeric." });
    }

    const response = await fetch(`https://api.football-data.org/v4/areas/${areaId}`, {
      headers: {
        "X-Auth-Token": process.env.API_KEY
      }
    });

    const data = await response.json();
    if (!response.ok) {
      return res.status(response.status).json(data);
    }
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

if (require.main === module) {
  const port = process.env.PORT || 3000;
  app.listen(port, () => console.log(`Server running on ${port}`));
}

module.exports = app;

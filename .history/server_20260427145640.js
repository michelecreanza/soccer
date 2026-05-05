const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();

app.use(cors());

// 👇 serve app.js as static file (optional but recommended)
app.get("/app.js", (req, res) => {
  res.sendFile(path.join(__dirname, "app.js"));
});

// 👇 homepage route
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

// API route
app.get("/api/matches", async (req, res) => {
  try {
    const response = await fetch(
      "https://api.football-data.org/v4/teams/109/matches",
      {
        headers: {
          "X-Auth-Token": "1c36c8c4dff84075bd98f7e59bfeae6d"
        }
      }
    );

    const data = await response.json();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});





app.listen(3000, () => console.log("Server running on 3000"));





app.get("/api/standings", async (req, res) => {
  try {
    const response = await fetch(
      "https://api.football-data.org/v4/competitions/SA/standings?standingType=TOTAL",
      {
        headers: {
          "X-Auth-Token": "1c36c8c4dff84075bd98f7e59bfeae6d"
        }
      }
    );

    const data = await response.json();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});




app.get("/api/team-matches/:id", async (req, res) => {
  try {
    const teamId = req.params.id;

    const response = await fetch(
      `https://api.football-data.org/v4/teams/${teamId}/matches`,
      {
        headers: {
          "X-Auth-Token": "1c36c8c4dff84075bd98f7e59bfeae6d"
        }
      }
    );

    const data = await response.json();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});






$("#btnAll").on("click", function () {

  $.ajax({
    url: "/api/matches",
    type: "GET"
  }).done(function (data) {

    const container = $("#matches");
    container.empty();

    data.matches.forEach(match => {

      const card = $(`
        <div class="card">
          ${match.homeTeam.name} vs ${match.awayTeam.name}
          <br>
          ${match.score.fullTime.home ?? "-"} - ${match.score.fullTime.away ?? "-"}
        </div>
      `);

      container.append(card);
    });

  });

});







$("#btnTeam").on("click", function () {

  $.ajax({
    url: "/api/team-matches",
    type: "GET"
  }).done(function (data) {

    const container = $("#matches");
    container.empty();

    data.matches.forEach(match => {

      const card = $(`
        <div class="card">
          ${match.homeTeam.name} vs ${match.awayTeam.name}
          <br>
          ${match.score.fullTime.home ?? "-"} - ${match.score.fullTime.away ?? "-"}
        </div>
      `);

      container.append(card);
    });

  });

});




$("#btnFinished").on("click", function () {

  $.ajax({
    url: "/api/matches-finished",
    type: "GET"
  }).done(function (data) {

    const container = $("#matches");
    container.empty();

    data.matches.forEach(match => {

      const card = $(`
        <div class="card" style="opacity:0.6; border-left:5px solid red;">
          ${match.homeTeam.name} vs ${match.awayTeam.name}
          <br>
          ${match.score.fullTime.home ?? "-"} - ${match.score.fullTime.away ?? "-"}
        </div>
      `);

      container.append(card);
    });

  });

});




 
// 1. ALL MATCHES
app.get("/api/matches", async (req, res) => {
  const response = await fetch(
    "https://api.football-data.org/v4/matches",
    {
      headers: { "X-Auth-Token": "1c36c8c4dff84075bd98f7e59bfeae6d" }
    }
  );

  const data = await response.json();
  res.json(data);
});


// 2. TEAM MATCHES (Juventus example)
app.get("/api/team-matches", async (req, res) => {
  const response = await fetch(
    "https://api.football-data.org/v4/teams/109/matches",
    {
      headers: { "X-Auth-Token": "1c36c8c4dff84075bd98f7e59bfeae6d" }
    }
  );

  const data = await response.json();
  res.json(data);
});


// 3. NEXT MATCHES ONLY (example filtered)
app.get("/api/matches-finished", async (req, res) => {
  const response = await fetch(
    "https://api.football-data.org/v4/matches?status=FINISHED",
    {
      headers: { "X-Auth-Token": "1c36c8c4dff84075bd98f7e59bfeae6d" }
    }
  );

  const data = await response.json();
  res.json(data);
});

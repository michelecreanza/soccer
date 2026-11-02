require("dotenv").config();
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




// API route
app.get("/api/sa-matches", async (req, res) => {
  try {
    const response = await fetch(
      "https://api.football-data.org/v4/competition/2019/matches",
      {
        headers: {
          "X-Auth-Token": process.env.API_KEY
        }
      }
    );

    const data = await response.json();
    res.json(data);
  } catch (err) {console.log(err);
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







app.get("/api/live", async (req, res) => {
  try {
    const teamId = req.params.id;

    const response = await fetch(
      `https://api.football-data.org/v4/matches`,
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






app.get("/api/scorers", async (req, res) => {
  try {
    const response = await fetch(
      "https://api.football-data.org/v4/competitions/SA/scorers",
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


app.get("/api/cl-matches", async (req, res) => {
  try {
    const response = await fetch(
      "https://api.football-data.org/v4/competitions/CL/matches",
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




app.get("/api/wc", async (req, res) => {
  try {
    const response = await fetch(
      "https://api.football-data.org/v4/competitions/WC/matches",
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
    const response = await fetch(
      "https://api.football-data.org/v4/competitions/CL/scorers",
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








app.get("/api/wc-scorers", async (req, res) => {
  try {
    const response = await fetch(
      "https://api.football-data.org/v4/competitions/WC/scorers",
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
    const limit = 700;
    const offset = req.query.offset || 0;

    const response = await fetch(
      `https://api.football-data.org/v4/teams?limit=${limit}&offset=${offset}`,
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

    const response = await fetch(
      "http://api.football-data.org/v4/persons/9554",
     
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

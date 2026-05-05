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







app.get("/api/live", async (req, res) => {
  try {
    const teamId = req.params.id;

    const response = await fetch(
      `https://api.football-data.org/v4/matches`,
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






app.get("/api/scorers", async (req, res) => {
  try {
    const response = await fetch(
      "https://api.football-data.org/v4/competitions/SA/scorers",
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


app.get("/api/cl-matches", async (req, res) => {
  try {
    const response = await fetch(
      "https://api.football-data.org/v4/competitions/CL/matches",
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




app.get("/api/wc", async (req, res) => {
  try {
    const response = await fetch(
      "https://api.football-data.org/v4/competitions/WC/matches",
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


app.get("/api/wc-standings", async (req, res) => {
  try {
    const response = await fetch(
      "https://api.football-data.org/v4/competitions/WC/standings?standingType=TOTAL",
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



app.get("/api/cl-standings", async (req, res) => {
  try {
    const response = await fetch(
      "https://api.football-data.org/v4/competitions/CL/standings?standingType=TOTAL",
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





app.get("/api/cl-scorers", async (req, res) => {
  try {
    const response = await fetch(
      "https://api.football-data.org/v4/competitions/CL/scorers",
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







app.get("/api/wc-scorers", async (req, res) => {
  try {
    const response = await fetch(
      "https://api.football-data.org/v4/competitions/WC/scorers",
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






// app.get("/api/player/:id", async (req, res) => {
//   try {
//     const id = req.params.id;

//     const response = await fetch(
//       "http://api.football-data.org/v4/persons/45",
//       {
//         headers: {
//           "X-Auth-Token": "1c36c8c4dff84075bd98f7e59bfeae6d"
//         }
//       }
//     );

//     const data = await response.json();
//     res.json(data);

//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });




app.get("/", (req, res) => {
  res.sendFile(__dirname + "/index.html");
});

app.get("/api/player/:id", async (req, res) => {
  try {
    const response = await fetch(
      "https://api.football-data.org/v4/persons/${req.params.id}",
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

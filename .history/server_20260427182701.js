// const express = require("express");
// const cors = require("cors");
// const path = require("path");


// const app = express();

// app.use(cors());

// // 👇 serve app.js as static file (optional but recommended)
// app.get("/app.js", (req, res) => {
//   res.sendFile(path.join(__dirname, "app.js"));
// });

// // 👇 homepage route
// app.get("/", (req, res) => {
//   res.sendFile(path.join(__dirname, "index.html"));
// });

// // API route
// app.get("/api/matches", async (req, res) => {
//   try {
//     const response = await fetch(
//       "https://api.football-data.org/v4/teams/109/matches",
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





// app.listen(3000, () => console.log("Server running on 3000"));





// app.get("/api/standings", async (req, res) => {
//   try {
//     const response = await fetch(
//       "https://api.football-data.org/v4/competitions/SA/standings?standingType=TOTAL",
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







// app.get("/api/live", async (req, res) => {
//   try {
//     const teamId = req.params.id;

//     const response = await fetch(
//       `https://api.football-data.org/v4/matches`,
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







// app.get("/api/scorers", async (req, res) => {
//   try {
//     const response = await fetch(
//       "https://api.football-data.org/v4/competitions/SA/scorers",
//       {
//         headers: {
//           "X-Auth-Token": "1c36c8c4dff84075bd98f7e59bfeae6d"
//         }
//       }
//     );

//     const data = await response.json();

//     console.log("SCORERS RAW:", data); // 👈 IMPORTANT DEBUG

//     res.json(data);

//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });



// app.get("/api/cl-matches", async (req, res) => {
//   try {
//     const response = await fetch(
//       "https://api.football-data.org/v4/competitions/CL/matches",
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


require("dotenv").config();

const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();
app.use(cors());

const API_KEY = process.env.API_KEY;

// 👇 serve static files from root folder
app.use(express.static(__dirname));



app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});


// ⚽ All matches
app.get("/api/matches", async (req, res) => {
  const response = await fetch("https://api.football-data.org/v4/matches", {
    headers: { "X-Auth-Token": API_KEY }
  });
  res.json(await response.json());
});

// 👤 Team matches
app.get("/api/team", async (req, res) => {
  const response = await fetch("https://api.football-data.org/v4/teams/109/matches", {
    headers: { "X-Auth-Token": API_KEY }
  });
  res.json(await response.json());
});

// 🏁 Finished matches
app.get("/api/finished", async (req, res) => {
  const response = await fetch("https://api.football-data.org/v4/matches?status=FINISHED", {
    headers: { "X-Auth-Token": API_KEY }
  });
  res.json(await response.json());
});

// 🏆 Standings
app.get("/api/standings", async (req, res) => {
  const response = await fetch("https://api.football-data.org/v4/competitions/SA/standings?standingType=TOTAL", {
    headers: { "X-Auth-Token": API_KEY }
  });
  res.json(await response.json());
});

// 🏆 Champions League
app.get("/api/cl", async (req, res) => {
  const response = await fetch("https://api.football-data.org/v4/competitions/CL/matches", {
    headers: { "X-Auth-Token": API_KEY }
  });
  res.json(await response.json());
});


const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Server running on " + PORT);
});

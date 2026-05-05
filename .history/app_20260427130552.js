console.log("App connected!");

console.log("app.js loaded");

$("#load").on("click", function () {
  console.log("BUTTON CLICKED"); // 👈 IMPORTANT
});




const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();

app.use(cors());
app.use(express.static("public"));
app.use(express.static("public"));


// $("#load").on("click", function () {
//   $("#matches").empty();

//   $.ajax({
//     url: "http://localhost:3000/api/matches",
//     type: "GET"
//   }).done(function (data) {


$("#load").on("click", function () {
    console.log("CLICKED");
  
    $.ajax({
      url: "http://localhost:3000/api/matches",
      type: "GET"
    })
    .done(function (data) {
      console.log("DATA RECEIVED:", data);
    })
    .fail(function (err) {
      console.log("AJAX ERROR:", err);
    });
  });

  
  

    const matches = data.matches;

    matches.forEach(match => {

      const home = match.homeTeam?.name || "TBD";
      const away = match.awayTeam?.name || "TBD";

      const homeScore = match.score?.fullTime?.home ?? "-";
      const awayScore = match.score?.fullTime?.away ?? "-";

      const date = new Date(match.utcDate).toLocaleString();
      const status = match.status;

      const card = $(`
        <div class="card">
          <div class="teams">${home} vs ${away}</div>
          <div class="score">${homeScore} - ${awayScore}</div>
          <div class="meta">Status: ${status}</div>
          <div class="meta">${date}</div>
        </div>
      `);

      $("#matches").append(card);
    });

  }).fail(function (err) {
    console.log("Error:", err);
  });
});

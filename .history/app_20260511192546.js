// npm start

$(document).ready(function () {

    $("#load").on("click", function () {
      console.log("CLICKED");
  
      $.ajax({
        url: "http://localhost:3000/api/matches",
        type: "GET"
      })
    

    .done(function (data) {
      console.log("DATA:", data);
    
      const container = $("#matches");
      container.empty();
    
      const matches = data.matches;
    
      if (!matches || matches.length === 0) {
        container.append("<p>No matches found</p>");
        return;
      }
    
      matches.forEach(match => {
    
        const home = match.homeTeam?.name || "TBD";
        const away = match.awayTeam?.name || "TBD";
    
        const homeLogo = match.homeTeam?.crest;
        const awayLogo = match.awayTeam?.crest;
    
        const homeScore = match.score?.fullTime?.home ?? "-";
        const awayScore = match.score?.fullTime?.away ?? "-";
    
        const competition = match.competition?.name || "";
        const date = new Date(match.utcDate).toLocaleString();
        const status = match.status;
    
        const card = $(`
          <div class="card">
            <div class="competition">${competition}</div>
    
            <div class="teams">
              <div class="team">
                <img src="${homeLogo}" />
                ${home}
              </div>
    
              <div class="score">${homeScore} - ${awayScore}</div>
    
              <div class="team">
                <img src="${awayLogo}" />
                ${away}
              </div>
            </div>
    
            <div class="meta">${status}</div>
            <div class="meta">${date}</div>
          </div>
        `);
    
        container.append(card);
      });
    });

    
    
    });
  });
  



  // $("#Serie").on("click", function () {

  //   $.ajax({
  //     url: "/api/sa-matches",
  //     type: "GET"
  //   }).done(function (data) {
  
  //     const container = $("#matches");
  //     container.empty();
  
  //     data.matches.forEach(match => {
  
  //       const home = match.homeTeam?.name || "TBD";
  //       const away = match.awayTeam?.name || "TBD";
  
  //       const card = $(`
  //         <div class="card">
  //           <div><b>🏆 Champions League</b></div>
  //           <div>${home} vs ${away}</div>
  //           <div>${match.score?.fullTime?.home ?? "-"} - ${match.score?.fullTime?.away ?? "-"}</div>
  //           <div>${match.status}</div>
  //           <div>${new Date(match.utcDate).toLocaleString()}</div>
  //         </div>
  //       `);
  
  //       // 🟢 LIVE highlight
  //       if (match.status === "LIVE") {
  //         card.css("border-left", "5px solid green");
  //       }
  
  //       // 🔴 FINISHED highlight
  //       if (match.status === "FINISHED") {
  //         card.css("opacity", "0.6");
  //         card.css("border-left", "5px solid red");
  //       }
  
  //       container.append(card);
  //     });
  
  //   });
  
  // });
  
  
  

  $(document).ready(function () {

    $("#Serie").on("click", function () {
      console.log("CLICKED");
  
      $.ajax({
        url: "/api/sa-matches",
        type: "GET"
      })
    

    .done(function (data) {
      console.log("DATA:", data);
    
      const container = $("#matches");
      container.empty();
    
      const matches = data.matches;
    
      if (!matches || matches.length === 0) {
        container.append("<p>No matches found</p>");
        return;
      }
    
      matches.forEach(match => {
    
        const home = match.homeTeam?.name || "TBD";
        const away = match.awayTeam?.name || "TBD";
    

        // const homeMatchday = match.matchday.name || "TBD";
        // const awayMatchday = match.amatchday.name || "TBD";
    


        const homeLogo = match.homeTeam?.crest;
        const awayLogo = match.awayTeam?.crest;
    
        const homeScore = match.score?.fullTime?.home ?? "-";
        const awayScore = match.score?.fullTime?.away ?? "-";
    
        const competition = match.competition?.name || "";
        const date = new Date(match.utcDate).toLocaleString();
        const status = match.status;
    
        const card = $(`
          <div class="card">
            <div class="competition">${competition}</div>
    
            <div class="teams">
              <div class="team">
                <img src="${homeLogo}" />
                ${home}
              </div>
    
              <div class="score">${homeScore} - ${awayScore}</div>
    
              <div class="team">
                <img src="${awayLogo}" />
                ${away}
              </div>
            </div>
    
            <div class="meta">${status}</div>
            <div class="meta">${date}</div>
          </div>
        `);
    
        container.append(card);
      });
    });

    
    
    });
  });
  



  
  $("#loadStandings").on("click", function () {
    console.log("LOAD STANDINGS");
  
    $.ajax({
      url: "http://localhost:3000/api/standings",
      type: "GET"
    })
    .done(function (data) {
      console.log("STANDINGS:", data);
  
      const container = $("#matches");
      container.empty();
  
      const tableData = data.standings[0].table;
  
      const table = $(`
        <table class="league-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Team</th>
              <th>Pts</th>
              <th>Played</th>
              <th>W</th>
              <th>D</th>
              <th>L</th>
            </tr>
          </thead>
          <tbody></tbody>
        </table>
      `);
  
      tableData.forEach(team => {
  
        const row = $(`
          <tr>
            <td>${team.position}</td>
            <td class="team-cell">
              <img src="${team.team.crest}" />
              ${team.team.name}
            </td>
            <td>${team.points}</td>
            <td>${team.playedGames}</td>
            <td>${team.won}</td>
            <td>${team.draw}</td>
            <td>${team.lost}</td>
          </tr>
        `);

        if (team.position <= 4) {
          row.css("background", "#1b5e20"); // green
        }
      
        // Relegation zone (bottom 3)
        if (team.position >= tableData.length - 2) {
          row.css("background", "#7f1d1d"); // red
        }
  
        table.find("tbody").append(row);
      });
  
      container.append(table);
    })
    .fail(function (err) {
      console.log("ERROR:", err);
    });
  });
 



  $(document).ready(function () {

    $("#live").on("click", function () {
      console.log("CLICKED");
  
      $.ajax({
        url: "http://localhost:3000/api/live",
        type: "GET"
      })
    

    .done(function (data) {
      console.log("DATA:", data);
          
    
      const container = $("#matches");
      container.empty();
    
      const matches = data.matches;
    
      if (!matches || matches.length === 0) {
        container.append("<p>No matches found</p>");
        return;
      }
    
      matches.forEach(match => {
    
        const home = match.homeTeam?.name || "TBD";
        const away = match.awayTeam?.name || "TBD";
    
        const homeLogo = match.homeTeam?.crest;
        const awayLogo = match.awayTeam?.crest;
    
        const homeScore = match.score?.fullTime?.home ?? "-";
        const awayScore = match.score?.fullTime?.away ?? "-";
    
        const competition = match.competition?.name || "";
        const date = new Date(match.utcDate).toLocaleString();
        const status = match.status;
    
        const card = $(`
          <div class="card">
            <div class="competition">${competition}</div>
    
            <div class="teams">
              <div class="team">
                <img src="${homeLogo}" />
                ${home}
              </div>
    
              <div class="score">${homeScore} - ${awayScore}</div>
    
              <div class="team">
                <img src="${awayLogo}" />
                ${away}
              </div>
            </div>
    
            <div class="meta">${status}</div>
            <div class="meta">${date}</div>
          </div>
        `);
    
        container.append(card);
      });
    });

    
    
    });
  });









  $(document).ready(function () {

    $("#scorers").on("click", function () {
      console.log("CLICKED");
  
      $.ajax({
        url: "http://localhost:3000/api/scorers",
        type: "GET"
      })
    


  .done(function (data) {
    console.log("DATA:", data);
          
    const container = $("#matches");
    container.empty();
  
    if (!data.scorers || data.scorers.length === 0) {
      container.append("<p>No scorers data available</p>");
      console.log("NO SCORERS:", data);
      return;
    }
  
    data.scorers.forEach(player => {
  
      const card = $(`
        <div class="card">
          <b>${player.player.name}</b><br>
          ${player.team.name}<br>
          Goals: ${player.goals}
        </div>
      `);
  
      container.append(card);
    });
  
  });
  




});
});



$("#btnCL").on("click", function () {

  $.ajax({
    url: "/api/cl-matches",
    type: "GET"
  }).done(function (data) {

    const container = $("#matches");
    container.empty();

    data.matches.forEach(match => {

      const home = match.homeTeam?.name || "TBD";
      const away = match.awayTeam?.name || "TBD";

      const card = $(`
        <div class="card">
          <div><b>🏆 Champions League</b></div>
          <div>${home} vs ${away}</div>
          <div>${match.score?.fullTime?.home ?? "-"} - ${match.score?.fullTime?.away ?? "-"}</div>
          <div>${match.status}</div>
          <div>${new Date(match.utcDate).toLocaleString()}</div>
        </div>
      `);

      // 🟢 LIVE highlight
      if (match.status === "LIVE") {
        card.css("border-left", "5px solid green");
      }

      // 🔴 FINISHED highlight
      if (match.status === "FINISHED") {
        card.css("opacity", "0.6");
        card.css("border-left", "5px solid red");
      }

      container.append(card);
    });

  });

});






$("#btnWC").on("click", function () {

  $.get("/api/wc", function (data) {

    const container = $("#matches");
    container.empty();

    data.matches.forEach(match => {

      const home = match.homeTeam?.name || "TBD";
      const away = match.awayTeam?.name || "TBD";

      const card = $(`
        <div class="card">
          <div><b>🌍 World Cup</b></div>
          <div>${home} vs ${away}</div>
          <div>${match.score?.fullTime?.home ?? "-"} - ${match.score?.fullTime?.away ?? "-"}</div>
          <div>${match.status}</div>
          <div>${new Date(match.utcDate).toLocaleString()}</div>
        </div>
      `);

      // 🟢 LIVE
      if (match.status === "LIVE") {
        card.css("border-left", "5px solid green");
      }

      // 🔴 FINISHED
      if (match.status === "FINISHED") {
        card.css("opacity", "0.6");
        card.css("border-left", "5px solid red");
      }

      container.append(card);
    });

  });

});





$("#btnWCStandings").on("click", function () {

  $.get("/api/wc-standings", function (data) {

    const container = $("#matches");
    container.empty();

    if (!data.standings || data.standings.length === 0) {
      container.append("<p>No World Cup standings available</p>");
      return;
    }

    data.standings.forEach(group => {

      // 🏷️ Group title
      container.append(`<h2>${group.group}</h2>`);

      const table = $(`
        <table class="league-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Team</th>
              <th>Pts</th>
              <th>P</th>
            </tr>
          </thead>
          <tbody></tbody>
        </table>
      `);

      group.table.forEach(team => {

        const row = $(`
          <tr>
            <td>${team.position}</td>
            <td>
              <img src="${team.team.crest}" width="20">
              ${team.team.name}
            </td>
            <td>${team.points}</td>
            <td>${team.playedGames}</td>
          </tr>
        `);

        // 🟢 Top 2 qualify
        if (team.position <= 2) {
          row.css("background", "#1b5e20");
        }

        table.find("tbody").append(row);
      });

      container.append(table);
    });

  });

});




$("#btnCLStandings").on("click", function () {

  $.get("/api/cl-standings", function (data) {

    const container = $("#matches");
    container.empty();

    if (!data.standings || data.standings.length === 0) {
      container.append("<p>No Champions League standings available</p>");
      return;
    }

    data.standings.forEach(group => {

      // 🏷️ Group name
      container.append(`<h2>${group.group}</h2>`);

      const table = $(`
        <table class="league-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Team</th>
              <th>Pts</th>
              <th>P</th>
              <th>GD</th>
            </tr>
          </thead>
          <tbody></tbody>
        </table>
      `);

      group.table.forEach(team => {

        const row = $(`
          <tr>
            <td>${team.position}</td>
            <td>
              <img src="${team.team.crest}" width="20">
              ${team.team.name}
            </td>
            <td>${team.points}</td>
            <td>${team.playedGames}</td>
            <td>${team.goalDifference}</td>
          </tr>
        `);

        // 🟢 Top 2 advance
        if (team.position <= 2) {
          row.css("background", "#1b5e20");
        }

        // 🟡 Europa League spot (3rd)
        if (team.position === 3) {
          row.css("background", "#665c00");
        }

        table.find("tbody").append(row);
      });

      container.append(table);
    });

  });

});






$(document).ready(function () {

  $("#btnCLScorers").on("click", function () {
    console.log("CLICKED");

    $.ajax({
      url: "http://localhost:3000/api/cl-scorers",
      type: "GET"
    })
  


.done(function (data) {
  console.log("DATA:", data);
        
  const container = $("#matches");
  container.empty();

  if (!data.scorers || data.scorers.length === 0) {
    container.append("<p>No scorers data available</p>");
    console.log("NO SCORERS:", data);
    return;
  }

  data.scorers.forEach(player => {

    const card = $(`
      <div class="card">
        <b>${player.player.name}</b><br>
        ${player.team.name}<br>
        Goals: ${player.goals}
      </div>
    `);

    container.append(card);
  });

});





});
});






$(document).ready(function () {

  $("#btnWCScorers").on("click", function () {
    console.log("CLICKED");

    $.ajax({
      url: "http://localhost:3000/api/wc-scorers",
      type: "GET"
    })
  


.done(function (data) {
  console.log("DATA:", data);
        
  const container = $("#matches");
  container.empty();

  if (!data.scorers || data.scorers.length === 0) {
    container.append("<p>No scorers data available</p>");
    console.log("NO SCORERS:", data);
    return;
  }

  data.scorers.forEach(player => {

    const card = $(`
      <div class="card">
        <b>${player.player.name}</b><br>
        ${player.team.name}<br>
        Goals: ${player.goals}
      </div>
    `);

    container.append(card);
  });

});





});
});







$("#btnPlayer").on("click", function () {

  // example: Salah ID
  const playerId = 113765;

  $.get(`/api/player/${playerId}`, function (data) {

    const container = $("#matches");
    container.empty();

    const contractUntil = data.currentTeam?.contract?.until || "Unknown";

    const end = data.currentTeam.contract.until;

if (new Date(end) < new Date()) {
  console.log("FREE AGENT");
}


    const card = $(`
      <div class="card">
        <h2>${data.name}</h2>
        <p><b>Position:</b> ${data.position}</p>
        <p><b>Nationality:</b> ${data.nationality}</p>
        <p><b>Date of Birth:</b> ${data.dateOfBirth}</p>
        <p><b>Team:</b> ${data.currentTeam?.name || "N/A"}</p>
        <p><b>Shirt:</b> ${data.shirtNumber}</p>


      <h3>🏟 Club</h3>
      <p><b>${data.currentTeam.name}</b></p>
      <p>${data.currentTeam.venue}</p>
      <img src="${data.currentTeam.crest}" width="60">

 <h3>📄 Contract</h3>
      <p>Start: ${data.currentTeam.contract?.start || "N/A"}</p>
      <p>Until: ${contractUntil}</p>

      </div>
    `);

    container.append(card);

  });

});





$("#loadTeam").on("click", function () {

  $.get("/api/team/109", function (data) {

    const container = $("#matches");
    container.empty();


    const squad = data.squad || [];

    if (squad.length === 0) {
      container.html("<p>No players found</p>");
      return;
    }

    squad.forEach(player => {

      const card = $(`
        <div class="card">
          <h3>${player.name}</h3>
          <p><b>Position:</b> ${player.position || "Unknown"}</p>
          <p><b>Nationality:</b> ${player.nationality || "Unknown"}</p>
        </div>
      `);

      container.append(card);
    });

  });

});



$("#loadJuventus").on("click", function () {

  $.get("/api/team/109", function (data) {

    const container = $("#matches");
    container.empty();


    console.log(data); // 🔥 check structure

    const squad = data.squad;

    if (!squad || squad.length === 0) {
      container.html("<p>No players found</p>");
      return;
    }

    squad.forEach(player => {

      const card = $(`
        <div class="card" style="margin:10px; padding:10px; background:#1e1e2f; color:white;">
          <h3>${player.name}</h3>
          <p><b>Position:</b> ${player.position || "Unknown"}</p>
          <p><b>Nationality:</b> ${player.nationality || "Unknown"}</p>
          <p><b>dateOfBirth:</b> ${player.dateOfBirth || "Unknown"}</p>
            <p><b>playerId:</b> ${player.id|| "Unknown"}</p>
        
        
      `);

      container.append(card);
    });

  }).fail(function (err) {
    console.log("ERROR:", err);
    $("#output").html("<p>Failed to load team</p>");
  });

});



$("#loadAllTeams").on("click", function () {

  $.get("/api/all-teams", function (data) {

    $("#output").empty();

    const teams = data.teams;

    if (!teams || teams.length === 0) {
      $("#output").html("<p>No teams found</p>");
      return;
    }

    teams.forEach(team => {

      const card = $(`
        <div class="card" style="
          margin:10px;
          padding:15px;
          background:#1e1e2f;
          color:white;
          display:inline-block;
          width:200px;
          border-radius:8px;
        ">
          <img src="${team.crest}" width="50">
          <h4>${team.name}</h4>
          <p>${team.venue}</p>
          <p><b>Founded:</b> ${team.founded}</p>
          <p><b>Team ID:</b> ${team.id}</p>
        </div>
      `);

      $("#output").append(card);
    });

  });

});




$("#loadRealMadrid").on("click", function () {

  $.get("/api/team/86", function (data) {

    const container = $("#matches");
    container.empty();


    console.log(data); // 🔥 check structure

    const squad = data.squad;

    if (!squad || squad.length === 0) {
      container.html("<p>No players found</p>");
      return;
    }

    squad.forEach(player => {

      const card = $(`
        <div class="card" style="margin:10px; padding:10px; background:#1e1e2f; color:white;">
          <h3>${player.name}</h3>
          <p><b>Position:</b> ${player.position || "Unknown"}</p>
          <p><b>Nationality:</b> ${player.nationality || "Unknown"}</p>
          <p><b>dateOfBirth:</b> ${player.dateOfBirth || "Unknown"}</p>
            <p><b>playerId:</b> ${player.id|| "Unknown"}</p>
        
        
      `);

      container.append(card);
    });

  }).fail(function (err) {
    console.log("ERROR:", err);
    $("#output").html("<p>Failed to load team</p>");
  });

});





$("#loadLiverpool").on("click", function () {

  $.get("/api/team/78", function (data) {
 

    const container = $("#matches");
    container.empty();


    console.log(data); // 🔥 check structure

    const squad = data.squad;

    if (!squad || squad.length === 0) {
      $("#output").html("<p>No players found</p>");
      return;
    }

    squad.forEach(player => {

      const card = $(`
        <div class="card" style="margin:10px; padding:10px; background:#1e1e2f; color:white;">
          <h3>${player.name}</h3>
          <p><b>Position:</b> ${player.position || "Unknown"}</p>
          <p><b>Nationality:</b> ${player.nationality || "Unknown"}</p>
          <p><b>dateOfBirth:</b> ${player.dateOfBirth || "Unknown"}</p>
            <p><b>playerId:</b> ${player.id|| "Unknown"}</p>
        
        
      `);

      container.append(card);
    });

  }).fail(function (err) {
    console.log("ERROR:", err);
    $("#output").html("<p>Failed to load team</p>");
  });

});


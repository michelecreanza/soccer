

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

  $(document).ready(function () {

    $("#scorers").on("click", function () {

      $.ajax({
        url: "http://localhost:3000/api/scorers",
        type: "GET"
      }).done(function (data) {
    
        const container = $("#matches");
        container.empty();
    
        data.scorers.forEach(player => {
    
          const card = $(`
            <div class="card">
              <div><b>${player.player.name}</b></div>
              <div>Team: ${player.team.name}</div>
              <div>Goals: ${player.goals}</div>
              <div>Assists: ${player.assists ?? 0}</div>
            </div>
          `);
    
          // 🟢 highlight top scorer
          if (player.rank === 1) {
            card.css("border-left", "5px solid gold");
          }
    
          container.append(card);
        });
    
      });
    
    });

    


    
    });
  });
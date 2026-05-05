// console.log("App connected!");



// $("#load").on("click", function () {
//   $("#matches").empty();

//   $.ajax({
//     url: "http://localhost:3000/api/matches",
//     type: "GET"
//   }).done(function (data) {

//     const matches = data.matches;

//     matches.forEach(match => {

//       const home = match.homeTeam?.name || "TBD";
//       const away = match.awayTeam?.name || "TBD";

//       const homeScore = match.score?.fullTime?.home ?? "-";
//       const awayScore = match.score?.fullTime?.away ?? "-";

//       const date = new Date(match.utcDate).toLocaleString();
//       const status = match.status;
// // 
//       const card = $(`
//         <div class="card">
//           <div class="teams">${home} vs ${away}</div>
//           <div class="score">${homeScore} - ${awayScore}</div>
//           <div class="meta">Status: ${status}</div>
//           <div class="meta">${date}</div>
//         </div>
//       `);

//       $("#matches").append(card);
//     });

//   }).fail(function (err) {
//     console.log("Error:", err);
//   });
// });





$(document).ready(function () {

    console.log("App ready");
  
    $("#load").on("click", function () {
      console.log("CLICKED");
  
      $.ajax({
        url: "http://localhost:3000/api/matches",
        type: "GET"
      })
    //   .done(function (data) {
    //     console.log("DATA:", data);

    .done(function (data) {
        console.log("DATA:", data);
      
        const container = $("#matches");
        container.empty(); // clear old data
      
        const matches = data.matches;
      
        matches.forEach(match => {
      
          const home = match.homeTeam?.name || "TBD";
          const away = match.awayTeam?.name || "TBD";
      
          const homeScore = match.score?.fullTime?.home ?? "-";
          const awayScore = match.score?.fullTime?.away ?? "-";
      
          const status = match.status;
          const date = new Date(match.utcDate).toLocaleString();
      
          const card = $(`
            <div class="card">
              <div class="teams">${home} vs ${away}</div>
              <div class="score">${homeScore} - ${awayScore}</div>
              <div class="meta">Status: ${status}</div>
              <div class="meta">${date}</div>
            </div>
          `);
      
          container.append(card);
        });
      });
      
      })
      .fail(function (err) {
        console.log("ERROR:", err);
      });
    });
  
  });
  
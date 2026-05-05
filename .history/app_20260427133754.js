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





// $(document).ready(function () {

//     console.log("App ready");
  
//     $("#load").on("click", function () {
//       console.log("CLICKED");
  
//       $.ajax({
//         url: "http://localhost:3000/api/matches",
//         type: "GET"
//       })
//       .done(function (data) {
//         console.log("DATA:", data);
//       })
//       .fail(function (err) {
//         console.log("ERROR:", err);
//       });
//     });
  
//   });
  





$(document).ready(function () {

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
        container.empty();
      
        if (!data.matches) {
          container.append("<p>No matches found</p>");
          return;
        }


      const match = $("<div id ='match'>");
      $(".container").append(match);
      //ADD THIS IN EVERY BUTTON: MAKE INNER DIV FOR BUTTON AND APPEND TO .CONTAINER
      //APPEND EVERYTHING TO INNER DIV

      const $name = $("<h1  >")
        .text(data.competition.name)
        .css("color", "red");

      $("#match").append($name);

      for (let i = 0; i < data.matches.length; i++) {
        console.log("matches " + i + ": " + data.matches[i].homeTeam.name);
        const $casa = $("<h2>")
          .text(data.matches[i].homeTeam.name)
          .css("color", "blue");

        $("#match").append($casa);

        const $winner1 = $("<h2>")
          .text(data.matches[i].score.fullTime.homeTeam)
          .css("color", "black");

        $("#match").append($winner1);

        console.log("matches " + i + ": " + data.matches[i].awayTeam.name);
        const $fucasa = $("<h2>")
          .text(data.matches[i].awayTeam.name)
          .css("color", "blue");

        $("#match").append($fucasa);

        const $winner = $("<h2>")
          .text(data.matches[i].score.fullTime.awayTeam)
          .css("color", "blak");

        $("#match").append($winner);

        console.log(
          "matches " + i + ": " + data.matches[i].score.fullTime.homeTeam
        );

        console.log("matches " + i + ": " + data.matches[i].score.winner);

        console.log("matches " + i + ": " + data.matches[i].utcDate);
        const $utcDate = $("<h4>")
          .text("  Played " + data.matches[i].utcDate)
          .css("color", "green");

        $("#match").append($utcDate);

      
        data.matches.forEach(match => {
          const home = match.homeTeam?.name || "TBD";
          const away = match.awayTeam?.name || "TBD";
      
          const card = $(`
            <div class="card">
              ${home} vs ${away}
            </div>
          `);
      
          container.append(card);
        });
      });
      
  
        $("#matches").html("<h2>Data loaded</h2>");
      })
      .fail(function (err) {
        console.log("ERROR:", err);
      });
  
    });
  

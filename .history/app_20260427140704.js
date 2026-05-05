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
      .done(function (data) {
        console.log("DATA:", data);


        // const SCHEDULED = $("<div id ='load'>");
        // $(".container").append(SCHEDULED);
        // //ADD THIS IN EVERY BUTTON: MAKE INNER DIV FOR BUTTON AND APPEND TO .CONTAINER
        // //APPEND EVERYTHING TO INNER DIV
  
        // for (let i = 0; i < data.matches.length; i++) {
        //   console.log("matches " + i + ": " + data.matches[i].homeTeam.name);
        //   const $Competizione = $("<h1>")
        //     .text(data.matches[i].competition.name)
        //     .css("color", "red");
  
        //   $(SCHEDULED).append($Competizione);

        //   const $utcDate = $("<h2>")
        //     .text("  Played " + data.matches[i].utcDate)
        //     .css("color", "green");

        //   $(SCHEDULED).append($utcDate);

        // }

      
        const container = $("#matches");
        container.empty();
      
        if (!data.matches) {
          container.append("<p>No matches found</p>");
          return;
        }

        
      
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
    })
    .fail(function (err) {
      console.log("ERROR:", err);
    });
  });
  
  
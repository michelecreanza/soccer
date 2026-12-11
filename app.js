// npm start

function renderScorerDetails(data, container) {
  container.empty();

  function addFields(parent, entity, fields) {
    const list = $("<dl class='scorer-detail-grid'></dl>");
    fields.forEach(function ([key, label]) {
      const value = entity?.[key];
      const item = $("<div class='scorer-detail'></div>");
      item.append($("<dt></dt>").text(label));
      item.append($("<dd></dd>").text(value === null || value === undefined || value === "" ? "Not provided" : value));
      list.append(item);
    });
    parent.append(list);
  }

  function addCrest(card, url, alt, className) {
    if (url) {
      card.append($(`<img alt="">`).addClass(className || "scorer-crest").attr({ src: url, "aria-label": alt }));
    }
  }

  const competition = data.competition || {};
  const season = data.season || {};
  const competitionCard = $("<article class='card scorer-competition'></article>");
  const competitionHeading = $("<div class='scorer-competition-heading'></div>");
  addCrest(competitionHeading, competition.emblem, competition.name || "Competition emblem", "scorer-emblem");
  const headingText = $("<div></div>");
  headingText.append($('<p class="scorer-eyebrow"></p>').text("TOP SCORERS"));
  headingText.append($('<h2></h2>').text(competition.name || "Competition"));
  headingText.append($('<p class="scorer-subtitle"></p>').text(`${competition.code || ""}${competition.type ? ` · ${competition.type}` : ""}`));
  competitionHeading.append(headingText);
  competitionCard.append(competitionHeading);
  const competitionInfo = $("<section class='scorer-subsection'></section>");
  competitionInfo.append($('<h3></h3>').text("Competition details"));
  addFields(competitionInfo, competition, [
    ["id", "Competition ID"], ["name", "Competition"], ["code", "Code"], ["type", "Type"]
  ]);
  competitionCard.append(competitionInfo);
  const seasonInfo = $("<section class='scorer-subsection'></section>");
  seasonInfo.append($('<h3></h3>').text("Season"));
  addFields(seasonInfo, season, [
    ["id", "Season ID"], ["startDate", "Start date"], ["endDate", "End date"], ["currentMatchday", "Current matchday"]
  ]);
  const stages = (season.stages || []).join(", ") || "Not provided";
  const stageGrid = $("<dl class='scorer-detail-grid'></dl>");
  stageGrid.append($("<div class='scorer-detail'><dt>Stages</dt></div>").append($("<dd></dd>").text(stages)));
  seasonInfo.append(stageGrid);
  competitionCard.append(seasonInfo);
  const winner = season.winner;
  if (winner) {
    const winnerInfo = $("<section class='scorer-subsection scorer-winner'></section>");
    const winnerHeading = $("<div class='scorer-team-heading'></div>");
    addCrest(winnerHeading, winner.crest, `${winner.name || "Winner"} crest`);
    winnerHeading.append($('<h3></h3>').text(`Season winner: ${winner.name || "Unknown"}`));
    winnerInfo.append(winnerHeading);
    addFields(winnerInfo, winner, [
      ["id", "Winner ID"], ["name", "Name"], ["shortName", "Short name"], ["tla", "TLA"],
      ["address", "Address"], ["phone", "Phone"], ["website", "Website"], ["email", "Email"],
      ["founded", "Founded"], ["clubColors", "Club colors"], ["venue", "Venue"], ["lastUpdated", "Last updated"]
    ]);
    competitionCard.append(winnerInfo);
  } else {
    competitionCard.append($('<p class="scorer-subtitle"></p>').text("Season winner: Not decided"));
  }
  container.append(competitionCard);

  const scorers = data.scorers || [];
  if (!scorers.length) {
    container.append($('<p></p>').text("No scorer data available."));
    return;
  }

  scorers.forEach(function (scorer, index) {
    const player = scorer.player || {};
    const team = scorer.team || {};
    const card = $("<article class='card scorer-card'></article>");
    const playerHeading = $("<div class='scorer-player-heading'></div>");
    playerHeading.append($('<span class="scorer-rank"></span>').text(String(index + 1).padStart(2, "0")));
    const playerTitle = $("<div></div>");
    playerTitle.append($('<h2></h2>').text(player.name || "Unknown player"));
    playerTitle.append($('<p class="scorer-subtitle"></p>').text([player.position, player.nationality].filter(Boolean).join(" · ") || "Player details"));
    playerHeading.append(playerTitle);
    card.append(playerHeading);

    const stats = $("<div class='scorer-stats'></div>");
    [["goals", "Goals"], ["assists", "Assists"], ["penalties", "Penalties"]].forEach(function ([key, label]) {
      const stat = $("<div class='scorer-stat'></div>");
      stat.append($("<strong></strong>").text(scorer[key] ?? "–"));
      stat.append($("<span></span>").text(label));
      stats.append(stat);
    });
    card.append(stats);

    const details = $("<div class='scorer-details-layout'></div>");
    const playerInfo = $("<section class='scorer-subsection'></section>");
    playerInfo.append($('<h3></h3>').text("Player profile"));
    addFields(playerInfo, player, [
      ["id", "Player ID"], ["firstName", "First name"], ["lastName", "Last name"],
      ["dateOfBirth", "Date of birth"], ["countryOfBirth", "Country of birth"],
      ["nationality", "Nationality"], ["position", "Position"], ["shirtNumber", "Shirt number"],
      ["lastUpdated", "Player last updated"]
    ]);
    details.append(playerInfo);
    const teamInfo = $("<section class='scorer-subsection'></section>");
    const teamHeading = $("<div class='scorer-team-heading'></div>");
    addCrest(teamHeading, team.crest, `${team.name || "Team"} crest`);
    teamHeading.append($('<h3></h3>').text(team.name || "Team"));
    teamInfo.append(teamHeading);
    addFields(teamInfo, team, [
      ["id", "Team ID"], ["name", "Name"], ["shortName", "Short name"], ["tla", "TLA"],
      ["address", "Address"], ["phone", "Phone"], ["website", "Website"], ["email", "Email"],
      ["founded", "Founded"], ["clubColors", "Club colors"], ["venue", "Venue"], ["lastUpdated", "Team last updated"]
    ]);
    details.append(teamInfo);
    card.append(details);
    container.append(card);
  });
}

function renderTeamDetails(team, container) {
  container.empty();
  if (!team || !team.id) {
    container.append($("<p></p>").text("No team details were returned."));
    return;
  }

  function addDetail(grid, label, value) {
    const item = $("<div class='scorer-detail'></div>");
    item.append($("<dt></dt>").text(label));
    item.append($("<dd></dd>").text(value === null || value === undefined || value === "" ? "Not provided" : value));
    grid.append(item);
  }

  const profile = $("<article class='card scorer-competition team-profile-panel'></article>");
  const header = $("<div class='scorer-competition-heading'></div>");
  if (team.crest) {
    header.append($(`<img class="team-profile-crest" alt="">`).attr("src", team.crest));
  }
  const headingText = $("<div></div>");
  headingText.append($('<p class="scorer-eyebrow"></p>').text(team.area?.name || "CLUB PROFILE"));
  headingText.append($('<h2></h2>').text(team.name || "Team"));
  headingText.append($('<p class="scorer-subtitle"></p>').text([team.shortName, team.tla].filter(Boolean).join(" · ")));
  header.append(headingText);
  profile.append(header);

  const teamDetails = $("<section class='scorer-subsection'></section>");
  teamDetails.append($('<h3></h3>').text("Club details"));
  const teamGrid = $("<dl class='scorer-detail-grid'></dl>");
  [
    ["Team ID", team.id], ["Short name", team.shortName], ["TLA", team.tla],
    ["Address", team.address], ["Website", team.website], ["Founded", team.founded],
    ["Club colors", team.clubColors], ["Venue", team.venue], ["Last updated", team.lastUpdated]
  ].forEach(([label, value]) => addDetail(teamGrid, label, value));
  if (team.area) {
    addDetail(teamGrid, "Country", team.area.name);
    addDetail(teamGrid, "Country code", team.area.code);
    addDetail(teamGrid, "Area ID", team.area.id);
  }
  teamDetails.append(teamGrid);
  if (team.website) {
    const link = $("<a class='team-profile-link' target='_blank' rel='noopener noreferrer'></a>")
      .attr("href", team.website)
      .text("Visit club website ↗");
    teamDetails.append(link);
  }
  profile.append(teamDetails);

  const competitions = team.runningCompetitions || [];
  const competitionSection = $("<section class='scorer-subsection'></section>");
  competitionSection.append($('<h3></h3>').text(`Competitions (${competitions.length})`));
  const competitionList = $("<div class='team-competition-list'></div>");
  competitions.forEach(function (competition) {
    const item = $("<div class='team-competition'></div>");
    if (competition.emblem) {
      item.append($(`<img alt="">`).attr("src", competition.emblem));
    }
    const text = $("<div></div>");
    text.append($("<strong></strong>").text(competition.name || "Competition"));
    text.append($("<span></span>").text([competition.code, competition.type].filter(Boolean).join(" · ")));
    item.append(text);
    item.append($("<small></small>").text(`ID ${competition.id ?? "-"}`));
    competitionList.append(item);
  });
  if (!competitions.length) {
    competitionList.append($("<p></p>").text("No running competitions listed."));
  }
  competitionSection.append(competitionList);
  profile.append(competitionSection);
  container.append(profile);

  if (team.coach) {
    const coach = team.coach;
    const coachCard = $("<article class='card team-coach-card'></article>");
    coachCard.append($('<p class="scorer-eyebrow"></p>').text("MANAGER"));
    coachCard.append($('<h3></h3>').text(coach.name || [coach.firstName, coach.lastName].filter(Boolean).join(" ") || "Coach"));
    const coachGrid = $("<dl class='scorer-detail-grid'></dl>");
    [
      ["Coach ID", coach.id], ["Date of birth", coach.dateOfBirth], ["Nationality", coach.nationality],
      ["Contract start", coach.contract?.start], ["Contract until", coach.contract?.until]
    ].forEach(([label, value]) => addDetail(coachGrid, label, value));
    coachCard.append(coachGrid);
    container.append(coachCard);
  }

  const squad = team.squad || [];
  const squadHeading = $("<h2 class='team-squad-heading'></h2>").text(`Squad (${squad.length})`);
  container.append(squadHeading);
  if (!squad.length) {
    container.append($("<p></p>").text("No squad information was returned."));
    return;
  }

  const squadTable = $("<table class='league-table team-squad-table'><thead><tr><th>Player</th><th>Position</th><th>Date of birth</th><th>Nationality</th><th>Player ID</th></tr></thead><tbody></tbody></table>");
  squad.forEach(function (player) {
    const row = $("<tr></tr>");
    [player.name, player.position, player.dateOfBirth, player.nationality, player.id]
      .forEach(value => row.append($("<td></td>").text(value ?? "Not provided")));
    squadTable.find("tbody").append(row);
  });
  container.append(squadTable);
}

function renderCompetitionTeams(data, container) {
  container.empty();
  const competition = data.competition || {};
  const season = data.season || {};
  const teams = data.teams || [];

  const summary = $("<section class='card match-season-summary'></section>");
  const heading = $("<div class='match-season-title'></div>");
  if (competition.emblem) {
    heading.append($(`<img alt="">`).attr("src", competition.emblem));
  }
  const headingText = $("<div></div>");
  headingText.append($('<p class="scorer-eyebrow"></p>').text("COMPETITION TEAMS"));
  headingText.append($('<h2></h2>').text(competition.name || "Bundesliga"));
  headingText.append($('<p class="scorer-subtitle"></p>').text([competition.code, competition.type].filter(Boolean).join(" · ")));
  heading.append(headingText);
  summary.append(heading);

  const summaryGrid = $("<dl class='scorer-detail-grid'></dl>");
  [
    ["Competition ID", competition.id], ["Season", data.filters?.season || season.startDate?.slice(0, 4)],
    ["Season ID", season.id], ["Teams", data.count ?? teams.length],
    ["Season starts", season.startDate], ["Season ends", season.endDate],
    ["Current matchday", season.currentMatchday], ["Winner", season.winner?.name]
  ].forEach(([label, value]) => {
    const item = $("<div class='scorer-detail'></div>");
    item.append($("<dt></dt>").text(label));
    item.append($("<dd></dd>").text(value === null || value === undefined || value === "" ? "Not decided / provided" : value));
    summaryGrid.append(item);
  });
  summary.append(summaryGrid);
  container.append(summary);

  if (!teams.length) {
    container.append($("<p></p>").text(`No ${competition.name || "competition"} teams were returned.`));
    return;
  }

  function addFields(parent, fields) {
    const grid = $("<dl class='scorer-detail-grid'></dl>");
    fields.forEach(([label, value]) => {
      const item = $("<div class='scorer-detail'></div>");
      item.append($("<dt></dt>").text(label));
      item.append($("<dd></dd>").text(value === null || value === undefined || value === "" ? "Not provided" : value));
      grid.append(item);
    });
    parent.append(grid);
  }

  teams.forEach(function (team) {
    const card = $("<article class='card competition-team-card'></article>");
    const teamHeading = $("<div class='scorer-team-heading'></div>");
    if (team.crest) {
      teamHeading.append($(`<img class="competition-team-crest" alt="">`).attr("src", team.crest));
    }
    if (team.area?.flag) {
      teamHeading.append($(`<img class="competition-country-flag" alt="">`).attr("src", team.area.flag));
    }
    const title = $("<div></div>");
    title.append($("<h3></h3>").text(team.name || "Team"));
    title.append($('<p class="scorer-subtitle"></p>').text([team.shortName, team.tla].filter(Boolean).join(" · ")));
    teamHeading.append(title);
    card.append(teamHeading);

    const club = $("<section class='scorer-subsection'></section>");
    club.append($('<h4></h4>').text("Club details"));
    addFields(club, [
      ["Team ID", team.id], ["Country", team.area?.name], ["Country code", team.area?.code],
      ["Address", team.address], ["Website", team.website], ["Founded", team.founded],
      ["Club colors", team.clubColors], ["Venue", team.venue]
    ]);
    if (team.website) {
      club.append($("<a class='team-profile-link' target='_blank' rel='noopener noreferrer'></a>").attr("href", team.website).text("Visit club website ↗"));
    }
    card.append(club);

    const coach = team.coach;
    if (coach) {
      const coachSection = $("<section class='scorer-subsection'></section>");
      coachSection.append($('<h4></h4>').text("Coach"));
      addFields(coachSection, [
        ["Name", coach.name || [coach.firstName, coach.lastName].filter(Boolean).join(" ")],
        ["Coach ID", coach.id], ["Date of birth", coach.dateOfBirth], ["Nationality", coach.nationality],
        ["Contract starts", coach.contract?.start], ["Contract until", coach.contract?.until]
      ]);
      card.append(coachSection);
    }

    const competitions = team.runningCompetitions || [];
    const competitionSection = $("<section class='scorer-subsection'></section>");
    competitionSection.append($('<h4></h4>').text(`Running competitions (${competitions.length})`));
    const competitionList = $("<div class='team-competition-list'></div>");
    competitions.forEach(function (item) {
      const entry = $("<div class='team-competition'></div>");
      if (item.emblem) entry.append($(`<img alt="">`).attr("src", item.emblem));
      const text = $("<div></div>");
      text.append($("<strong></strong>").text(item.name || "Competition"));
      text.append($("<span></span>").text([item.code, item.type].filter(Boolean).join(" · ")));
      entry.append(text);
      entry.append($("<small></small>").text(`ID ${item.id ?? "-"}`));
      competitionList.append(entry);
    });
    competitionSection.append(competitionList);
    card.append(competitionSection);

    const squad = team.squad || [];
    const squadDetails = $("<details class='team-squad-details'></details>");
    squadDetails.append($("<summary></summary>").text(`Squad (${squad.length})`));
    if (squad.length) {
      const table = $("<table class='league-table team-squad-table'><thead><tr><th>Player</th><th>Position</th><th>Date of birth</th><th>Nationality</th><th>ID</th></tr></thead><tbody></tbody></table>");
      squad.forEach(function (player) {
        const row = $("<tr></tr>");
        [player.name, player.position, player.dateOfBirth, player.nationality, player.id]
          .forEach(value => row.append($("<td></td>").text(value ?? "Not provided")));
        table.find("tbody").append(row);
      });
      squadDetails.append(table);
    } else {
      squadDetails.append($("<p></p>").text("No squad listed."));
    }
    card.append(squadDetails);
    container.append(card);
  });
}

function renderCompetitionStandings(data, container) {
  container.empty();
  const competition = data.competition || {};
  const season = data.season || {};
  const isChampionsLeague = competition.code === "CL"
    || String(competition.name || "").toLowerCase().includes("champions league");
  const tableRows = data.standings?.find(item => item.type === "TOTAL")?.table
    || data.standings?.[0]?.table
    || [];

  const summary = $("<section class='card match-season-summary'></section>");
  summary.append($("<p class='scorer-eyebrow'></p>").text(
    isChampionsLeague ? "CHAMPIONS LEAGUE · LEAGUE PHASE" : "LEAGUE STANDINGS"
  ));
  summary.append($("<h2></h2>").text(competition.name || "League standings"));
  summary.append($("<p class='scorer-subtitle'></p>").text(
    `Season: ${season.startDate || data.filters?.season || "Unknown"} – ${season.endDate || "Unknown"} · Matchday ${season.currentMatchday ?? "Unknown"}`
  ));
  container.append(summary);

  if (!tableRows.length) {
    container.append($("<p></p>").text("No standings were returned for this competition."));
    return;
  }

  if (isChampionsLeague) {
    container.append($("<p class='cl-qualification-note'></p>").text(
      "Places 1–8: direct to the Round of 16 · 9–24: knockout play-offs · 25–36: out of Europe"
    ));
  }

  const table = $("<table class='league-table'><thead><tr><th>#</th><th>Team</th><th>Pts</th><th>P</th><th>W</th><th>D</th><th>L</th><th>GF</th><th>GA</th><th>GD</th></tr></thead><tbody></tbody></table>");
  if (isChampionsLeague) {
    table.find("thead tr").append($("<th></th>").text("Status"));
  }

  tableRows.forEach(function (entry, index) {
    const position = entry.position ?? index + 1;
    const row = $("<tr></tr>").append($("<td></td>").text(position));
    const teamCell = $("<td class='team-cell'></td>");
    if (entry.team?.crest) teamCell.append($('<img alt="" width="20">').attr("src", entry.team.crest));
    teamCell.append(document.createTextNode(entry.team?.name || "Unknown team"));
    row.append(teamCell);
    ["points", "playedGames", "won", "draw", "lost", "goalsFor", "goalsAgainst", "goalDifference"]
      .forEach(key => row.append($("<td></td>").text(entry[key] ?? "–")));

    if (isChampionsLeague) {
      let status;
      if (position <= 8) {
        status = "Round of 16";
        row.addClass("cl-direct");
      } else if (position <= 24) {
        status = "Play-offs";
        row.addClass("cl-playoff");
      } else {
        status = "Out of Europe";
        row.addClass("cl-eliminated");
      }
      row.append($("<td class='cl-status'></td>").text(status));
    } else if (position <= 4) {
      row.css("background-color", "#1b5e20");
    } else if (position > tableRows.length - 3) {
      row.css("background-color", "#7f1d1d");
    }

    table.find("tbody").append(row);
  });
  container.append(table);
}

function loadCompetitionResource(code, resource) {
  const container = $("#matches");
  const competitionNames = {
    WC: "World Cup", PL: "Premier League", BSA: "Brazil Serie A", DED: "Eredivisie",
    ELC: "Championship", CL: "Champions League", PD: "La Liga", SA: "Serie A",
    EC: "European Championship", PPL: "Primeira Liga", FL1: "Ligue 1",
    CLI: "Copa Libertadores", BL1: "Bundesliga", EL: "Europa League"
  };
  const name = competitionNames[code] || code;
  container.empty().append($("<p></p>").text(`Loading ${name} ${resource}…`));

  const endpoint = `https://mccalcio-app.netlify.app/api/competition/${code}/${resource}`;
  $.get(endpoint)
    .done(function (data) {
      if (resource === "matches") {
        renderCompetitionMatches(data, container, `${name} matches`);
      } else if (resource === "standings") {
        renderCompetitionStandings(data, container);
      } else {
        renderScorerDetails(data, container);
      }
    })
    .fail(function (xhr) {
      const message = xhr.responseJSON?.message || xhr.responseJSON?.error
        || `Could not load ${name} ${resource} (HTTP ${xhr.status}).`;
      container.empty().append($("<p></p>").text(message));
    });
}

function renderPersonDetails(person, container, selectedClub) {
  container.empty();
  if (!person || !person.id) {
    container.append($("<p></p>").text("No player details were returned."));
    return;
  }

  function addDetails(parent, entity, fields) {
    const grid = $("<dl class='scorer-detail-grid'></dl>");
    fields.forEach(function ([key, label]) {
      const value = entity?.[key];
      const item = $("<div class='scorer-detail'></div>");
      item.append($("<dt></dt>").text(label));
      item.append($("<dd></dd>").text(value === null || value === undefined || value === "" ? "Not provided" : value));
      grid.append(item);
    });
    parent.append(grid);
  }

  const currentTeam = person.currentTeam || {};
  const team = selectedClub || (currentTeam.type === "MEN_NATIONAL" ? {} : currentTeam);
  const differentCurrentTeam = currentTeam.id && currentTeam.id !== team.id ? currentTeam : null;
  const profile = $("<article class='card scorer-competition player-profile-panel'></article>");
  const header = $("<div class='scorer-competition-heading'></div>");
  if (team.crest || currentTeam.crest) {
    header.append($(`<img class='team-profile-crest' alt="">`).attr("src", team.crest || currentTeam.crest));
  }
  const title = $("<div></div>");
  title.append($('<p class="scorer-eyebrow"></p>').text("PLAYER PROFILE"));
  title.append($('<h2></h2>').text(person.name || "Player"));
  title.append($('<p class="scorer-subtitle"></p>').text([person.position, person.nationality].filter(Boolean).join(" · ")));
  header.append(title);
  profile.append(header);

  const playerInfo = $("<section class='scorer-subsection'></section>");
  playerInfo.append($('<h3></h3>').text("Player details"));
  addDetails(playerInfo, person, [
    ["id", "Player ID"], ["firstName", "First name"], ["lastName", "Last name"],
    ["dateOfBirth", "Date of birth"], ["nationality", "Nationality"], ["section", "Section"],
    ["position", "Position"], ["shirtNumber", "Shirt number"], ["lastUpdated", "Last updated"]
  ]);
  profile.append(playerInfo);

  const clubInfo = $("<section class='scorer-subsection'></section>");
  const clubHeading = $("<div class='scorer-team-heading'></div>");
  if (team.area?.flag) {
    clubHeading.append($(`<img class="match-area-flag" alt="">`).attr("src", team.area.flag));
  }
  clubHeading.append($('<h3></h3>').text(`Club: ${team.name || "Not listed"}`));
  clubInfo.append(clubHeading);
  addDetails(clubInfo, team, [
    ["id", "Team ID"], ["name", "Name"], ["shortName", "Short name"], ["tla", "TLA"],
    ["address", "Address"], ["website", "Website"], ["founded", "Founded"],
    ["clubColors", "Club colors"], ["venue", "Venue"]
  ]);
  if (team.area) {
    const areaInfo = $("<div class='player-area-info'></div>");
    areaInfo.append($("<span></span>").text(`Country: ${team.area.name || "Unknown"} · Code: ${team.area.code || "--"} · Area ID: ${team.area.id ?? "--"}`));
    clubInfo.append(areaInfo);
  }
  if (team.website) {
    clubInfo.append($("<a class='team-profile-link' target='_blank' rel='noopener noreferrer'></a>").attr("href", team.website).text("Visit club website ↗"));
  }

  const contract = team.contract || {};
  const contractInfo = $("<section class='scorer-subsection'></section>");
  contractInfo.append($('<h3></h3>').text("Contract"));
  addDetails(contractInfo, contract, [["start", "Starts"], ["until", "Until"]]);
  clubInfo.append(contractInfo);

  const competitions = team.runningCompetitions || [];
  const competitionSection = $("<section class='scorer-subsection'></section>");
  competitionSection.append($('<h3></h3>').text(`Current competitions (${competitions.length})`));
  const competitionList = $("<div class='team-competition-list'></div>");
  competitions.forEach(function (competition) {
    const item = $("<div class='team-competition'></div>");
    if (competition.emblem) {
      item.append($(`<img alt="">`).attr("src", competition.emblem));
    }
    const text = $("<div></div>");
    text.append($("<strong></strong>").text(competition.name || "Competition"));
    text.append($("<span></span>").text([competition.code, competition.type].filter(Boolean).join(" · ") || "Details unavailable"));
    item.append(text);
    item.append($("<small></small>").text(`ID ${competition.id ?? "-"}`));
    competitionList.append(item);
  });
  if (!competitions.length) {
    competitionList.append($("<p></p>").text("No current competitions listed."));
  }
  competitionSection.append(competitionList);
  clubInfo.append(competitionSection);
  profile.append(clubInfo);

  if (differentCurrentTeam) {
    const currentTeamInfo = $("<section class='scorer-subsection'></section>");
    const teamLabel = currentTeam.type === "MEN_NATIONAL" ? "National team" : "Current team";
    currentTeamInfo.append($('<h3></h3>').text(`${teamLabel}: ${currentTeam.name || "Not listed"}`));
    addDetails(currentTeamInfo, currentTeam, [
      ["id", "Team ID"], ["name", "Name"], ["shortName", "Short name"], ["tla", "TLA"],
      ["website", "Website"]
    ]);
    profile.append(currentTeamInfo);
  }
  container.append(profile);
}

function renderCompetitionMatches(data, container, viewTitle) {
  container.empty();
  const matches = data.matches || [];
  const competition = data.competition || matches[0]?.competition || {};
  const resultSet = data.resultSet || {};
  const summary = $("<section class='card match-season-summary'></section>");
  const title = $("<div class='match-season-title'></div>");
  if (competition.emblem) {
    title.append($(`<img alt="">`).attr("src", competition.emblem));
  }
  const titleText = $("<div></div>");
  titleText.append($('<p class="scorer-eyebrow"></p>').text("COMPETITION FIXTURES"));
  titleText.append($('<h2></h2>').text(viewTitle || competition.name || "Football matches"));
  titleText.append($('<p class="scorer-subtitle"></p>').text([competition.code, competition.type].filter(Boolean).join(" · ")));
  title.append(titleText);
  summary.append(title);

  const summaryGrid = $("<dl class='scorer-detail-grid'></dl>");
  [
    ["Competition ID", competition.id], ["Season", data.filters?.season || matches[0]?.season?.startDate?.slice(0, 4)],
    ["Event filter", data.filters?.e],
    ["Limit", data.filters?.limit], ["Offset", data.filters?.offset],
    ["Filtered competitions", data.filters?.competitions], ["Permission", data.filters?.permission],
    ["Total matches", resultSet.count ?? matches.length],
    ["Result competitions", resultSet.competitions],
    ["Played", resultSet.played ?? matches.filter(match => match.status === "FINISHED").length],
    ["First match", resultSet.first || matches.map(match => match.utcDate?.slice(0, 10)).filter(Boolean).sort()[0]],
    ["Last match", resultSet.last || matches.map(match => match.utcDate?.slice(0, 10)).filter(Boolean).sort().at(-1)]
  ].forEach(([label, value]) => {
    const item = $("<div class='scorer-detail'></div>");
    item.append($("<dt></dt>").text(label));
    item.append($("<dd></dd>").text(value ?? "Not provided"));
    summaryGrid.append(item);
  });
  summary.append(summaryGrid);
  container.append(summary);

  if (!matches.length) {
    container.append($("<p></p>").text(`No ${viewTitle || competition.name || "football"} matches were returned.`));
    return;
  }

  matches.forEach(function (match) {
    const card = $("<article class='card match-card-detailed'></article>");
    const topLine = $("<div class='match-card-topline'></div>");
    topLine.append($("<span></span>").text(`${match.competition?.name || competition.name || "Match"} · Matchday ${match.matchday ?? "-"}`));
    topLine.append($("<span class='match-status'></span>").text((match.status || "Unknown").replaceAll("_", " ")));
    card.append(topLine);

    const teams = $("<div class='match-teams-detailed'></div>");
    [[match.homeTeam, "home"], [match.awayTeam, "away"]].forEach(([team, side]) => {
      const teamBlock = $(`<div class="match-team-detailed ${side}"></div>`);
      if (team?.crest) {
        teamBlock.append($(`<img alt="">`).attr("src", team.crest));
      }
      teamBlock.append($("<strong></strong>").text(team?.name || "TBD"));
      teamBlock.append($("<span></span>").text([team?.shortName, team?.tla].filter(Boolean).join(" · ")));
      teams.append(teamBlock);
    });
    const score = match.score || {};
    const scoreBlock = $("<div class='match-score-detailed'></div>");
    scoreBlock.append($("<strong></strong>").text(`${score.fullTime?.home ?? "-"} – ${score.fullTime?.away ?? "-"}`));
    scoreBlock.append($("<span></span>").text(match.utcDate ? new Date(match.utcDate).toLocaleString() : "Date unavailable"));
    teams.children().eq(0).after(scoreBlock);
    card.append(teams);

    const details = $("<details class='match-extra-details'></details>");
    details.append($("<summary></summary>").text("Match details"));
    const detailGrid = $("<dl class='scorer-detail-grid'></dl>");
    const area = match.area || {};
    const detailFields = [
      ["Match ID", match.id], ["Area", [area.name, area.code].filter(Boolean).join(" · ")],
      ["Area ID", area.id], ["Competition ID", match.competition?.id], ["Competition code", match.competition?.code],
      ["Home team ID", match.homeTeam?.id], ["Away team ID", match.awayTeam?.id],
      ["Stage", match.stage], ["Group", match.group],
      ["Winner", score.winner], ["Duration", score.duration],
      ["Half-time score", score.halfTime ? `${score.halfTime.home ?? "-"} – ${score.halfTime.away ?? "-"}` : null],
      ["Season", match.season?.startDate && match.season?.endDate ? `${match.season.startDate} to ${match.season.endDate}` : null],
      ["Season ID", match.season?.id], ["Current matchday", match.season?.currentMatchday],
      ["Season winner", match.season?.winner?.name],
      ["Last updated", match.lastUpdated], ["Odds", match.odds?.msg]
    ];
    detailFields.forEach(([label, value]) => {
      const item = $("<div class='scorer-detail'></div>");
      item.append($("<dt></dt>").text(label));
      item.append($("<dd></dd>").text(value ?? "Not provided"));
      detailGrid.append(item);
    });
    if (area.flag) {
      const flagItem = $("<div class='scorer-detail'></div>");
      flagItem.append($("<dt></dt>").text("Area flag"));
      flagItem.append($(`<img class="match-area-flag" alt="">`).attr("src", area.flag));
      detailGrid.append(flagItem);
    }
    details.append(detailGrid);

    const referees = match.referees || [];
    const refereeSection = $("<section class='match-referees'></section>");
    refereeSection.append($("<h4></h4>").text(`Officials (${referees.length})`));
    if (referees.length) {
      referees.forEach(function (referee) {
        refereeSection.append($("<p></p>").text([referee.name, referee.type, referee.nationality, referee.id ? `ID ${referee.id}` : null].filter(Boolean).join(" · ")));
      });
    } else {
      refereeSection.append($("<p></p>").text("No officials listed."));
    }
    details.append(refereeSection);
    card.append(details);
    applyMatchStatusStyle(card, match);
    container.append(card);
  });
}

function applyMatchStatusStyle(card, match) {
  const status = (match.status || "").toUpperCase();

  // 🟢 Live matches blink to stand out.
  if (status === "IN_PLAY" || status === "LIVE") {
    card.addClass("match-card-in-play");
  }

  // 🟢 LIVE highlight
  if (status === "LIVE" || status === "IN_PLAY") {
    card.css("border-left", "5px solid green");
  }

  // 🔴 FINISHED highlight
  if (status === "FINISHED") {
    card.css("opacity", "0.6");
    card.css("border-left", "5px solid red");
  }
}

function renderTrends(data, container) {
  container.empty();
  const meta = data.meta || {};
  const filters = meta.filters || {};
  const resultSet = meta.result_set || meta.resultSet || {};
  const matches = data.trends || [];

  const summary = $("<section class='card match-season-summary'></section>");
  summary.append($('<p class="scorer-eyebrow"></p>').text("MATCH TRENDS"));
  summary.append($("<h2></h2>").text("Football trends · December 6, 2026"));
  const summaryGrid = $("<dl class='scorer-detail-grid'></dl>");
  [
    ["Requested date", filters.dateFrom || "2026-12-06"], ["Date through", filters.dateTo],
    ["Window", filters.window], ["Competitions", filters.competitions],
    ["Consider side", filters.consider_side], ["Matches returned", resultSet.count ?? matches.length],
    ["Result competitions", resultSet.competitions], ["First result", resultSet.first], ["Last result", resultSet.last]
  ].forEach(([label, value]) => {
    const item = $("<div class='scorer-detail'></div>");
    item.append($("<dt></dt>").text(label));
    item.append($("<dd></dd>").text(value === null || value === undefined || value === "" ? "Not provided" : value));
    summaryGrid.append(item);
  });
  summary.append(summaryGrid);
  container.append(summary);

  if (!matches.length) {
    container.append($('<p></p>').text("No trend matches were returned for this date."));
    return;
  }

  const formatLabel = key => key.replaceAll("_", " ").replace(/\b\w/g, character => character.toUpperCase());
  const formatValue = (key, value) => {
    if (value === null || value === undefined || value === "") return "Not provided";
    if (key.startsWith("pct_") && typeof value === "number") return `${value}%`;
    if (Array.isArray(value)) return value.length ? value.join(", ") : "None";
    if (typeof value === "object") return JSON.stringify(value);
    return String(value);
  };

  matches.forEach(match => {
    const competition = match.competition || {};
    const card = $("<article class='card match-card-detailed'></article>");
    const topLine = $("<div class='match-card-topline'></div>");
    topLine.append($("<span></span>").text(`${competition.name || "Competition"} · Matchday ${match.matchday ?? "–"}`));
    topLine.append($("<span class='match-status'></span>").text((match.status || "Unknown").replaceAll("_", " ")));
    card.append(topLine);

    const teams = $("<div class='match-teams-detailed'></div>");
    [[match.homeTeam, "home"], [match.awayTeam, "away"]].forEach(([team, side]) => {
      const teamBlock = $(`<div class="match-team-detailed ${side}"></div>`);
      if (team?.crest) teamBlock.append($('<img alt="">').attr("src", team.crest));
      teamBlock.append($("<strong></strong>").text(team?.name || "TBD"));
      teams.append(teamBlock);
    });
    const fullTime = match.score?.fullTime || {};
    const homeScore = fullTime.homeTeam ?? fullTime.home;
    const awayScore = fullTime.awayTeam ?? fullTime.away;
    const scoreBlock = $("<div class='match-score-detailed'></div>");
    scoreBlock.append($("<strong></strong>").text(`${homeScore ?? "–"} – ${awayScore ?? "–"}`));
    scoreBlock.append($("<span></span>").text(match.utcDate ? new Date(match.utcDate).toLocaleString() : "Date unavailable"));
    teams.children().eq(0).after(scoreBlock);
    card.append(teams);

    const details = $("<details class='match-extra-details'></details>");
    details.append($("<summary></summary>").text("Match and trend details"));
    const matchGrid = $("<dl class='scorer-detail-grid'></dl>");
    const area = competition.area || match.area || {};
    const halfTime = match.score?.halfTime || {};
    [
      ["Match ID", match.id], ["Competition", competition.name], ["Competition code", competition.code],
      ["Area", area.name], ["Area code", area.code], ["Matchday", match.matchday], ["Season ID", match.season?.id],
      ["Season", match.season?.startDate && match.season?.endDate ? `${match.season.startDate} – ${match.season.endDate}` : null],
      ["Status", match.status], ["Winner", match.score?.winner], ["Duration", match.score?.duration],
      ["Half-time score", (halfTime.homeTeam ?? halfTime.home) != null ? `${halfTime.homeTeam ?? halfTime.home} – ${halfTime.awayTeam ?? halfTime.away}` : null],
      ["Season winner", match.season?.winner?.name], ["Last updated", match.lastUpdated],
      ["Odds", match.odds?.message || match.odds?.msg]
    ].forEach(([label, value]) => {
      const item = $("<div class='scorer-detail'></div>");
      item.append($("<dt></dt>").text(label));
      item.append($("<dd></dd>").text(value ?? "Not provided"));
      matchGrid.append(item);
    });
    details.append(matchGrid);

    [["Home trends", match.trend?.home], ["Away trends", match.trend?.away]].forEach(([heading, stats]) => {
      const section = $("<section class='scorer-subsection'></section>");
      section.append($("<h3></h3>").text(heading));
      const grid = $("<dl class='scorer-detail-grid'></dl>");
      if (stats && Object.keys(stats).length) {
        Object.entries(stats).forEach(([key, value]) => {
          const item = $("<div class='scorer-detail'></div>");
          item.append($("<dt></dt>").text(formatLabel(key)));
          item.append($("<dd></dd>").text(formatValue(key, value)));
          grid.append(item);
        });
      } else {
        const item = $("<div class='scorer-detail'><dt>Data</dt></div>").append($("<dd></dd>").text("No trend metrics returned."));
        grid.append(item);
      }
      section.append(grid);
      details.append(section);
    });

    card.append(details);
    applyMatchStatusStyle(card, { ...match, status: (match.status || "").toUpperCase() });
    container.append(card);
  });
}

$(document).ready(function () {
  const competitionEmblems = {
    SA: "https://crests.football-data.org/SA.png",
    PL: "https://crests.football-data.org/PL.png",
    BL1: "https://crests.football-data.org/BL1.png",
    PD: "https://crests.football-data.org/PD.png",
    FL1: "https://crests.football-data.org/FL1.png",
    BSA: "https://crests.football-data.org/bsa.png",
    DED: "https://crests.football-data.org/ED.png",
    ELC: "https://crests.football-data.org/ELC.png",
    PPL: "https://crests.football-data.org/PPL.png",
    CL: "https://crests.football-data.org/CL.png",
    EL: "https://crests.football-data.org/EL.png",
    WC: "https://crests.football-data.org/wm26.png",
    EC: "https://crests.football-data.org/ec.png",
    CLI: "https://crests.football-data.org/CLI.svg"
  };

  $(".custom-competition-select").each(function () {
    const container = $(this);
    const select = document.getElementById(container.data("custom-select"));
    const trigger = $("<button type='button' class='custom-select-trigger' aria-haspopup='listbox' aria-expanded='false'></button>");
    const menu = $("<div class='custom-select-menu' role='listbox' hidden></div>");
    const placeholder = select.options[0].text;

    trigger.text(placeholder);
    container.append(trigger, menu);

    [...select.children].forEach(child => {
      if (child.tagName === "OPTGROUP") {
        menu.append($("<div class='custom-select-group'></div>").text(child.label));
        [...child.children].forEach(option => addOption(option));
      } else {
        addOption(child);
      }
    });

    function addOption(option) {
      const code = option.dataset.emblem || option.value.match(/-(SA|PL|BL1|PD|FL1|BSA|DED|ELC|PPL|CL|EL|WC|EC|CLI)$/)?.[1];
      const item = $("<button type='button' class='custom-select-option' role='option'></button>")
        .attr("data-value", option.value);
      if (code) {
        item.append($("<img alt=''>").attr("src", competitionEmblems[code]));
      } else if (option.value.startsWith("btn") || option.value.startsWith("load")) {
        item.append($("<span class='custom-select-icon' aria-hidden='true'></span>").text(option.value.startsWith("btn") ? "🌍" : "⚽"));
      }
      item.append($("<span></span>").text(option.text));
      item.on("click", () => {
        select.value = option.value;
        $(select).trigger("change");
        closeMenu();
      });
      menu.append(item);
    }

    function closeMenu() {
      menu.prop("hidden", true);
      trigger.attr("aria-expanded", "false");
      trigger.text(placeholder);
    }

    trigger.on("click", () => {
      const open = trigger.attr("aria-expanded") === "true";
      $(".custom-select-menu").prop("hidden", true);
      $(".custom-select-trigger").attr("aria-expanded", "false");
      if (!open) {
        menu.prop("hidden", false);
        trigger.attr("aria-expanded", "true");
      }
    });

    $(document).on("click", event => {
      if (!container.is(event.target) && !container.has(event.target).length) closeMenu();
    });
  });

  $(".action-select").on("change", function () {
    const resourceAction = this.value.match(/^competition(Matches|Standings|Scorers)-([A-Z]+)$/);
    if (resourceAction) {
      const resource = { Matches: "matches", Standings: "standings", Scorers: "scorers" }[resourceAction[1]];
      loadCompetitionResource(resourceAction[2], resource);
      this.value = "";
      return;
    }
    const actionButton = document.getElementById(this.value);
    this.value = "";
    if (actionButton) {
      actionButton.click();
    }
  });

  $("button[data-competition-resource]").on("click", function () {
    const code = $(this).data("competition-code");
    const resource = $(this).data("competition-resource");
    loadCompetitionResource(code, resource);
  });

  $("button[data-team-lookup-name]").on("click", function () {
    const container = $("#matches");
    const competition = $(this).data("team-lookup-competition");
    const teamName = $(this).data("team-lookup-name");
    container.empty().append($("<p></p>").text(`Loading ${teamName} profile and squad…`));

    $.get("https://mccalcio-app.netlify.app/api/team-lookup", { competition, name: teamName })
      .done(function (team) {
        renderTeamDetails(team, container);
      })
      .fail(function (xhr) {
        const message = xhr.responseJSON?.message || xhr.responseJSON?.error
          || `Could not load ${teamName} profile (HTTP ${xhr.status}).`;
        container.empty().append($("<p></p>").text(message));
      });
  });

  $("#loadPersonMatches").on("click", function () {
    const container = $("#matches");
    container.empty().append("<p>Loading Kerim Alajbegović’s match history…</p>");

    $.get("https://mccalcio-app.netlify.app/api/person/272213/matches")
      .done(function (data) {
        renderCompetitionMatches(data, container, `${data.person?.name || "Player"} — match history`);

        if (data.person) {
          const person = data.person;
          const profile = $("<article class='card scorer-competition player-profile-panel'></article>");
          profile.append($('<p class="scorer-eyebrow"></p>').text("PLAYER MATCH HISTORY"));
          profile.append($("<h2></h2>").text(person.name || "Player"));
          const details = $("<dl class='scorer-detail-grid'></dl>");
          [
            ["Player ID", person.id], ["First name", person.firstName], ["Last name", person.lastName],
            ["Date of birth", person.dateOfBirth], ["Nationality", person.nationality],
            ["Section", person.section], ["Position", person.position],
            ["Shirt number", person.shirtNumber], ["Last updated", person.lastUpdated]
          ].forEach(([label, value]) => {
            const item = $("<div class='scorer-detail'></div>");
            item.append($("<dt></dt>").text(label));
            item.append($("<dd></dd>").text(value === null || value === undefined || value === "" ? "Not provided" : value));
            details.append(item);
          });
          profile.append(details);
          if (data.aggregations) {
            const summary = typeof data.aggregations === "string"
              ? data.aggregations
              : JSON.stringify(data.aggregations);
            profile.append($('<p class="scorer-subtitle"></p>').text(`Aggregations: ${summary}`));
          }
          container.prepend(profile);
        }
      })
      .fail(function (xhr) {
        const message = xhr.responseJSON?.message || xhr.responseJSON?.error || `Could not load player matches (HTTP ${xhr.status}).`;
        container.empty().append($("<p></p>").text(message));
      });
  });

  $("button[data-finished-person-id]").on("click", function () {
    const container = $("#matches");
    const personId = $(this).data("finished-person-id");
    const requestedName = $(this).text().replace("Load ", "").replace(" All Matches", "");
    container.empty().append($("<p></p>").text(`Loading ${requestedName}’s matches…`));

    $.get(`https://mccalcio-app.netlify.app/api/person/${personId}/all-matches`)
      .done(function (data) {
        const personName = data.person?.name || requestedName;
        renderCompetitionMatches(data, container, `${personName} — all matches`);
        if (data.person) {
          const profile = $("<article class='card scorer-competition player-profile-panel'></article>");
          profile.append($('<p class="scorer-eyebrow"></p>').text("PLAYER · MATCH HISTORY"));
          profile.append($("<h2></h2>").text(personName));
          const fields = $("<dl class='scorer-detail-grid'></dl>");
          [
            ["Player ID", data.person.id], ["First name", data.person.firstName],
            ["Last name", data.person.lastName], ["Date of birth", data.person.dateOfBirth],
            ["Nationality", data.person.nationality], ["Section", data.person.section],
            ["Position", data.person.position], ["Shirt number", data.person.shirtNumber],
            ["Last updated", data.person.lastUpdated]
          ].forEach(([label, value]) => {
            const item = $("<div class='scorer-detail'></div>");
            item.append($("<dt></dt>").text(label));
            item.append($("<dd></dd>").text(value === null || value === undefined || value === "" ? "Not provided" : value));
            fields.append(item);
          });
          profile.append(fields);
          container.prepend(profile);
        }
      })
      .fail(function (xhr) {
        const message = xhr.responseJSON?.message || xhr.responseJSON?.error
          || `Could not load ${requestedName}’s matches (HTTP ${xhr.status}).`;
        container.empty().append($("<p></p>").text(message));
      });
  });

  $("#loadSubOutMatches").on("click", function () {
    const container = $("#matches");
    container.empty().append("<p>Loading Kerim Alajbegović’s subbed-off matches…</p>");

    $.get("https://mccalcio-app.netlify.app/api/person/272213/sub-out-matches")
      .done(function (data) {
        renderCompetitionMatches(data, container, `Kerim Alajbegović — substituted-off matches`);
        if (data.person) {
          const profile = $("<article class='card scorer-competition player-profile-panel'></article>");
          profile.append($('<p class="scorer-eyebrow"></p>').text("PLAYER · EVENT FILTER: SUB_OUT"));
          profile.append($("<h2></h2>").text(data.person.name || "Player"));
          const details = $("<dl class='scorer-detail-grid'></dl>");
          [
            ["Player ID", data.person.id], ["Nationality", data.person.nationality],
            ["Section", data.person.section], ["Position", data.person.position],
            ["Shirt number", data.person.shirtNumber], ["Last updated", data.person.lastUpdated]
          ].forEach(([label, value]) => {
            const item = $("<div class='scorer-detail'></div>");
            item.append($("<dt></dt>").text(label));
            item.append($("<dd></dd>").text(value === null || value === undefined || value === "" ? "Not provided" : value));
            details.append(item);
          });
          profile.append(details);
          if (data.aggregations) {
            const summary = typeof data.aggregations === "string" ? data.aggregations : JSON.stringify(data.aggregations);
            profile.append($('<p class="scorer-subtitle"></p>').text(`Aggregations: ${summary}`));
          }
          container.prepend(profile);
        }
      })
      .fail(function (xhr) {
        const message = xhr.responseJSON?.message || xhr.responseJSON?.error || `Could not load substituted-off matches (HTTP ${xhr.status}).`;
        container.empty().append($("<p></p>").text(message));
      });
  });

  $("button[data-area-id]").on("click", function () {
    const container = $("#matches");
    const areaId = $(this).data("area-id");
    const areaName = $(this).data("area-name");
    container.empty().append($("<p></p>").text(`Loading ${areaName} area…`));

    $.get(`https://mccalcio-app.netlify.app/api/areas/${areaId}`)
      .done(function (area) {
        container.empty();

        const info = $("<article class='card'></article>");
        info.css("grid-column", "1 / -1");
        const title = $("<h2></h2>").text(area.name || areaName);
        if (area.flag) {
          title.prepend($(`<img width="28" alt="" class="area-flag">`).attr("src", area.flag));
        }
        info.append(title);
        info.append($("<p></p>").text(`Area ID: ${area.id ?? "Unknown"} · Code: ${area.code || "Unknown"}`));
        info.append($("<p></p>").text(`Parent: ${area.parentArea || "Unknown"} (ID ${area.parentAreaId ?? "Unknown"})`));
        container.append(info);

        const children = area.childAreas || [];
        if (!children.length) {
          container.append($("<p></p>").text("No child areas were returned."));
          return;
        }

        const table = $("<table class='league-table'><thead><tr><th>ID</th><th>Area</th><th>Country code</th><th>Parent area</th></tr></thead><tbody></tbody></table>");
        children.forEach(function (child) {
          const row = $("<tr></tr>");
          row.append($("<td></td>").text(child.id ?? "-"));
          const nameCell = $("<td class='team-cell'></td>");
          if (child.flag) {
            nameCell.append($(`<img width="22" alt="">`).attr("src", child.flag));
          }
          nameCell.append(document.createTextNode(child.name || "Unknown"));
          row.append(nameCell);
          row.append($("<td></td>").text(child.countryCode || "-"));
          row.append($("<td></td>").text(child.parentArea || "-"));
          table.find("tbody").append(row);
        });
        container.append(table);
      })
      .fail(function (xhr) {
        const message = xhr.responseJSON?.message || xhr.responseJSON?.error || `Could not load Europe areas (HTTP ${xhr.status}).`;
        container.empty().append($("<p></p>").text(message));
      });
  });
});

$(document).ready(function () {
  $("#btnPDStandings").on("click", function () {
    const container = $("#matches");
    container.empty().append("<p>Loading La Liga standings…</p>");

    $.get("https://mccalcio-app.netlify.app/api/pd-standings")
      .done(function (data) {
        container.empty();

        const competition = data.competition?.name || "La Liga";
        const season = data.season;
        const info = $("<div class='card'></div>");
        info.append($("<h2></h2>").text(competition));
        info.append($("<p></p>").text(`Season: ${season?.startDate || data.filters?.season || "Unknown"} – ${season?.endDate || ""}`));
        info.append($("<p></p>").text(`Matchday: ${season?.currentMatchday ?? "Unknown"}`));
        container.append(info);

        const tableData = data.standings?.find(standing => standing.type === "TOTAL")?.table
          || data.standings?.[0]?.table
          || [];
        if (!tableData.length) {
          container.append($("<p></p>").text("No La Liga standings were returned."));
          return;
        }

        const table = $("<table class='league-table'><thead><tr><th>#</th><th>Team</th><th>Pts</th><th>P</th><th>W</th><th>D</th><th>L</th><th>GF</th><th>GA</th><th>GD</th></tr></thead><tbody></tbody></table>");
        tableData.forEach(function (entry, index) {
          const row = $("<tr></tr>");
          const position = entry.position ?? index + 1;
          row.append($("<td></td>").text(position));

          const teamCell = $("<td class='team-cell'></td>");
          if (entry.team?.crest) {
            teamCell.append($(`<img src="${entry.team.crest}" alt="" width="20">`));
          }
          teamCell.append(document.createTextNode(entry.team?.name || "Unknown team"));
          row.append(teamCell);
          ["points", "playedGames", "won", "draw", "lost", "goalsFor", "goalsAgainst", "goalDifference"].forEach(function (key) {
            row.append($("<td></td>").text(entry[key] ?? "-"));
          });

          if (position <= 4) {
            row.css("background-color", "#1b5e20");
          } else if (position > tableData.length - 3) {
            row.css("background-color", "#7f1d1d");
          }
          table.find("tbody").append(row);
        });
        container.append(table);
      })
      .fail(function (xhr) {
        const message = xhr.responseJSON?.message
          || xhr.responseJSON?.error
          || `Could not load La Liga standings (HTTP ${xhr.status}).`;
        container.empty().append($("<p></p>").text(message));
      });
  });
});




$(document).ready(function () {
  const apiBase = "/api";
  const results = $("#goalPlayerResults");

  function loadPlayerGoalMatches(playerId) {
    const container = $("#matches");
    container.empty().append("<p>Loading player goal matches…</p>");
    $.get(`${apiBase}/person/${encodeURIComponent(playerId)}/goal-matches`)
      .done(data => renderCompetitionMatches(data, container, `${data.person?.name || "Player"} goal matches`))
      .fail(xhr => {
        const message = xhr.responseJSON?.message || xhr.responseJSON?.error
          || `Could not load goal matches (HTTP ${xhr.status}).`;
        container.empty().append($("<p></p>").text(message));
      });
  }

  function searchPlayers() {
    const query = $("#goalPlayerQuery").val().trim();
    results.empty();
    if (query.length < 2) {
      results.append($("<p class='search-note'></p>").text("Enter at least two letters to search."));
      return;
    }

    const searchButton = $("#findGoalPlayers").prop("disabled", true).text("Searching…");
    $.get(`${apiBase}/player-search`, { q: query })
      .done(data => {
        const matches = data.results || [];
        if (!matches.length) {
          results.append($("<p class='search-note'></p>").text("No matching player found. Try a first or last name."));
          return;
        }
        matches.forEach(item => {
          const player = item.player || {};
          const team = item.team?.name ? ` · ${item.team.name}` : "";
          const resultButton = $("<button type='button'></button>")
            .text(`${player.name || "Unknown player"}${team}`)
            .on("click", () => loadPlayerGoalMatches(player.id));
          results.append(resultButton);
        });
      })
      .fail(xhr => {
        const message = xhr.responseJSON?.message || xhr.responseJSON?.error
          || `Could not search players (HTTP ${xhr.status}).`;
        results.append($("<p class='search-note'></p>").text(message));
      })
      .always(() => searchButton.prop("disabled", false).text("Search players"));
  }

  $("#findGoalPlayers").on("click", searchPlayers);
  $("#goalPlayerQuery").on("keydown", event => {
    if (event.key === "Enter") {
      event.preventDefault();
      searchPlayers();
    }
  });

  const profileResults = $("#profilePlayerResults");
  function searchProfilePlayers() {
    const query = $("#profilePlayerQuery").val().trim();
    profileResults.empty();
    if (query.length < 2) {
      profileResults.append($("<p class='search-note'></p>").text("Enter at least two letters to search."));
      return;
    }

    const searchButton = $("#findProfilePlayers").prop("disabled", true).text("Searching…");
    $.get(`${apiBase}/player-search`, { q: query })
      .done(data => {
        const matches = data.results || [];
        if (!matches.length) {
          profileResults.append($("<p class='search-note'></p>").text("No matching player found. Try a first or last name."));
          return;
        }

        matches.forEach(item => {
          const player = item.player;
          const clubName = item.team?.name || "Club not listed";
          const resultButton = $("<button type='button'></button>")
            .text(`${player.name} · ${clubName}`)
            .on("click", () => {
              const container = $("#matches");
              container.empty().append($("<p></p>").text(`Loading ${player.name}’s profile and club…`));
              $.get(`${apiBase}/player/${encodeURIComponent(player.id)}`)
                .done(person => {
                  if (!item.team?.id) {
                    renderPersonDetails(person, container, item.team);
                    return;
                  }
                  $.get(`${apiBase}/team/${encodeURIComponent(item.team.id)}`)
                    .done(club => renderPersonDetails(person, container, club))
                    .fail(() => renderPersonDetails(person, container, item.team));
                })
                .fail(xhr => {
                  const message = xhr.responseJSON?.message || xhr.responseJSON?.error
                    || `Could not load ${player.name}’s profile (HTTP ${xhr.status}).`;
                  container.empty().append($("<p></p>").text(message));
                });
            });
          profileResults.append(resultButton);
        });
      })
      .fail(xhr => {
        const message = xhr.responseJSON?.message || xhr.responseJSON?.error
          || `Could not search player profiles (HTTP ${xhr.status}).`;
        profileResults.append($("<p class='search-note'></p>").text(message));
      })
      .always(() => searchButton.prop("disabled", false).text("Search players"));
  }

  $("#findProfilePlayers").on("click", searchProfilePlayers);
  $("#profilePlayerQuery").on("keydown", event => {
    if (event.key === "Enter") {
      event.preventDefault();
      searchProfilePlayers();
    }
  });
});

$(document).ready(function () {

    $("#load").on("click", function () {
      console.log("CLICKED");
  
      $.ajax({
        url: "https://mccalcio-app.netlify.app/api/matches",
        type: "GET"
      })
    

    .done(function (data) {
      renderCompetitionMatches(data, $("#matches"), "Juventus matches");
    });

    
    
    });
  });
  


  

  $(document).ready(function () {

    $("#Serie").on("click", function () {
      console.log("CLICKED");
  
      $.ajax({
        url: "https://mccalcio-app.netlify.app/api/sa-matches",
        type: "GET"
      })
    

    .done(function (data) {
      renderCompetitionMatches(data, $("#matches"));
    })
    .fail(function (xhr) {
      const message = xhr.responseJSON?.message || xhr.responseJSON?.error || `Could not load Serie A matches (HTTP ${xhr.status}).`;
      $("#matches").empty().append($("<p></p>").text(message));
    });

    
    
    });
  });
  



  
  $("#loadStandings").on("click", function () {
    console.log("LOAD STANDINGS");
  
    $.ajax({
      url: "https://mccalcio-app.netlify.app/api/standings",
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
    $.get("https://mccalcio-app.netlify.app/api/live")
      .done(data => renderCompetitionMatches(data, $("#matches"), "Live matches"));
  });
});


  $(document).ready(function () {

    $("#scorers").on("click", function () {
      console.log("CLICKED");
  
      $.ajax({
      url: "https://mccalcio-app.netlify.app/api/scorers",
        type: "GET"
      })
    


  .done(function (data) {
    renderScorerDetails(data, $("#matches"));
  });
  




});
});



$("#btnCL").on("click", function () {
  $.get("https://mccalcio-app.netlify.app/api/cl-matches")
    .done(data => renderCompetitionMatches(data, $("#matches"), "Champions League matches"));
});


$("#btnWC").on("click", function () {
  $.get("https://mccalcio-app.netlify.app/api/wc")
    .done(data => renderCompetitionMatches(data, $("#matches"), "World Cup matches"));
});


$("#btnWCStandings").on("click", function () {

  $.get("https://mccalcio-app.netlify.app/api/wc-standings", function (data) {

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
  loadCompetitionResource("CL", "standings");
});



$(document).ready(function () {

  $("#btnCLScorers").on("click", function () {
    console.log("CLICKED");

    $.ajax({
      url: "https://mccalcio-app.netlify.app/api/cl-scorers",
      type: "GET"
    })
  


.done(function (data) {
  renderScorerDetails(data, $("#matches"));
});





});
});






$(document).ready(function () {

  $("#btnWCScorers").on("click", function () {
    console.log("CLICKED");

    $.ajax({
      url: "https://mccalcio-app.netlify.app/api/wc-scorers",
      type: "GET"
    })
  


.done(function (data) {
  renderScorerDetails(data, $("#matches"));
});





});
});







$("#loadTeam").on("click", function () {

  $.get("https://mccalcio-app.netlify.app/api/team/109", function (data) {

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
  const container = $("#matches");
  container.empty().append("<p>Loading Juventus club details…</p>");

  $.get("https://mccalcio-app.netlify.app/api/team/109")
    .done(function (data) {
      renderTeamDetails(data, container);
    })
    .fail(function (xhr) {
      const message = xhr.responseJSON?.message || xhr.responseJSON?.error || `Could not load Juventus details (HTTP ${xhr.status}).`;
      container.empty().append($("<p></p>").text(message));
    });
});



$("#loadAllTeams").on("click", function () {

  $.get("https://mccalcio-app.netlify.app/api/all-teams", function (data) {

    $("#matches").empty();

    const teams = data.teams;

    if (!teams || teams.length === 0) {
      $("#matches").html("<p>No teams found</p>");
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

      $("#matches").append(card);
    });

  });

});

$("button[data-team-competition]").on("click", function () {
  const container = $("#matches");
  const code = $(this).data("team-competition");
  const name = $(this).data("competition-name");
  container.empty().append($("<p></p>").text(`Loading ${name} teams…`));

  const url = code === "BL1" ? "https://mccalcio-app.netlify.app/api/competitions/BL1/teams" : `https://mccalcio-app.netlify.app/api/competition-teams/${code}`;
  $.get(url)
    .done(function (data) {
      renderCompetitionTeams(data, container);
    })
    .fail(function (xhr) {
      const message = xhr.responseJSON?.message || xhr.responseJSON?.error || `Could not load ${name} teams (HTTP ${xhr.status}).`;
      container.empty().append($("<p></p>").text(message));
    });
});




$("#loadRealMadrid").on("click", function () {
  const container = $("#matches");
  container.empty().append("<p>Loading Real Madrid club details…</p>");

  $.get("https://mccalcio-app.netlify.app/api/team/86")
    .done(function (data) {
      renderTeamDetails(data, container);
    })
    .fail(function (xhr) {
      const message = xhr.responseJSON?.message || xhr.responseJSON?.error || `Could not load Real Madrid details (HTTP ${xhr.status}).`;
      container.empty().append($("<p></p>").text(message));
    });
});

$("#loadLiverpool").on("click", function () {
  const container = $("#matches");
  container.empty().append("<p>Loading Liverpool club details…</p>");

  $.get("https://mccalcio-app.netlify.app/api/team/64")
    .done(function (data) {
      renderTeamDetails(data, container);
    })
    .fail(function (xhr) {
      const message = xhr.responseJSON?.message || xhr.responseJSON?.error || `Could not load Liverpool details (HTTP ${xhr.status}).`;
      container.empty().append($("<p></p>").text(message));
    });
});

$("#loadItaly").on("click", function () {
  const container = $("#matches");
  container.empty().append($("<p></p>").text("Loading Italy national team and players…"));

  $.get("https://mccalcio-app.netlify.app/api/team/784")
    .done(function (data) {
      renderTeamDetails(data, container);
    })
    .fail(function (xhr) {
      const message = xhr.responseJSON?.message || xhr.responseJSON?.error || `Could not load Italy's team and players (HTTP ${xhr.status}).`;
      container.empty().append($("<p></p>").text(message));
    });
});









$("#btnPL").on("click", function () {
  $.get("https://mccalcio-app.netlify.app/api/pl-matches")
    .done(data => renderCompetitionMatches(data, $("#matches"), "Premier League matches"));
});


  $(document).ready(function () {

    $("#Europa").on("click", function () {
  const container = $("#matches");
  container.empty().append($("<p></p>").text("Loading Europa League matches…"));

  $.get("https://mccalcio-app.netlify.app/api/el-matches")
    .done(data => renderCompetitionMatches(data, container, "Europa League matches"))
    .fail(function (xhr) {
      const message = xhr.responseJSON?.message || xhr.responseJSON?.error || `Could not load Europa League matches (HTTP ${xhr.status}).`;
      container.empty().append($("<p></p>").text(message));
    });
});
  });


$("#EuropaStandings").on("click", function () {

  $.get("https://mccalcio-app.netlify.app/api/ec-standings", function (data) {

    const container = $("#matches");
    container.empty();

    if (!data.standings || data.standings.length === 0) {
      container.append("<p>No Europa Cup standings available</p>");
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







  $("#btnPLStandings").on("click", function () {
    console.log("LOAD STANDINGS");
  
    $.ajax({
      url: "https://mccalcio-app.netlify.app/api/plstandings",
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

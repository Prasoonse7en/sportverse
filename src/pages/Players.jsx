import React, { useState } from "react";

function Players() {
const [selectedPlayer, setSelectedPlayer] = useState(null);

const players = [
{
name: "Virat Kohli",
sport: "🏏 Cricket",
team: "Royal Challengers Bangalore",
role: "Batsman",
country: "India",
jersey: "18",
status: "Active",
},
{
name: "Rohit Sharma",
sport: "🏏 Cricket",
team: "Mumbai Indians",
role: "Batsman",
country: "India",
jersey: "45",
status: "Active",
},
{
name: "Bukayo Saka",
sport: "⚽ Football",
team: "Arsenal",
role: "Forward",
country: "England",
jersey: "7",
status: "Active",
},
{
name: "LeBron James",
sport: "🏀 Basketball",
team: "Los Angeles Lakers",
role: "Forward",
country: "USA",
jersey: "23",
status: "Active",
},
{
name: "Carlos Alcaraz",
sport: "🎾 Tennis",
team: "Spain",
role: "Singles",
country: "Spain",
jersey: "-",
status: "Active",
},
{
name: "Jude Bellingham",
sport: "⚽ Football",
team: "Real Madrid",
role: "Midfielder",
country: "England",
jersey: "5",
status: "Active",
},
];

if (selectedPlayer) {
return ( <div className="matches-page">

```
    <div style={{ padding: "20px" }}>
      <button
        className="view-all"
        onClick={() => setSelectedPlayer(null)}
      >
        ← Back to Players
      </button>
    </div>

    <section className="matches-header">
      <span className="section-label">
        ATHLETE PROFILE
      </span>

      <h1>{selectedPlayer.name}</h1>

      <p>
        {selectedPlayer.sport} • {selectedPlayer.role}
      </p>
    </section>

    <section className="section">
      <div className="team-card">

        <div className="team-logo">
          {selectedPlayer.sport.split(" ")[0]}
        </div>

        <div className="team-info">

          <h3>{selectedPlayer.name}</h3>

          <p>
            🏆 {selectedPlayer.team}
          </p>

          <span>
            {selectedPlayer.country}
          </span>

        </div>

      </div>
    </section>

    <section className="section">

      <div className="section-header">
        <h2>Player Information</h2>
      </div>

      <div className="schedule-card">

        <div className="schedule-row">
          <strong>Sport</strong>
          <span>{selectedPlayer.sport}</span>
        </div>

        <div className="schedule-row">
          <strong>Team</strong>
          <span>{selectedPlayer.team}</span>
        </div>

        <div className="schedule-row">
          <strong>Role</strong>
          <span>{selectedPlayer.role}</span>
        </div>

        <div className="schedule-row">
          <strong>Country</strong>
          <span>{selectedPlayer.country}</span>
        </div>

        <div className="schedule-row">
          <strong>Jersey / Ranking</strong>
          <span>{selectedPlayer.jersey}</span>
        </div>

        <div className="schedule-row">
          <strong>Status</strong>
          <span>{selectedPlayer.status}</span>
        </div>

      </div>

    </section>

    {selectedPlayer.name === "Virat Kohli" && (
      <section className="section">

        <div className="section-header">
          <h2>⚡ Live Match Activity</h2>
          <span>🔴 LIVE</span>
        </div>

        <div className="loading-card">

          🔴 Currently involved in the live
          RCB vs Mumbai Indians match.

          <br />
          <br />

          🏏 Recent event: FOUR

          <br />

          🏏 Recent event: 1 RUN

        </div>

      </section>
    )}

  </div>
);

}

return ( <div className="matches-page">


  <section className="matches-header">

    <span className="section-label">
      ATHLETE CENTER
    </span>

    <h1>
      Top <span>Players.</span>
    </h1>

    <p>
      Discover players, teams, sports and athlete information
      from around the world.
    </p>

  </section>

  <div className="match-filters">

    <button className="filter active-filter">
      All Players
    </button>

    <button className="filter">
      🏏 Cricket
    </button>

    <button className="filter">
      ⚽ Football
    </button>

    <button className="filter">
      🏀 Basketball
    </button>

    <button className="filter">
      🎾 Tennis
    </button>

  </div>

  <section className="matches-section">

    <div className="matches-section-header">

      <div>

        <span className="section-label">
          FEATURED ATHLETES
        </span>

        <h2>Popular Players</h2>

      </div>

      <span className="match-count">
        {players.length} Players
      </span>

    </div>

    <div className="team-grid">

      {players.map((player) => (

        <div
          className="team-card"
          key={player.name}
          onClick={() => setSelectedPlayer(player)}
          style={{ cursor: "pointer" }}
        >

          <div className="team-logo">
            {player.sport.split(" ")[0]}
          </div>

          <div className="team-info">

            <h3>{player.name}</h3>

            <p>{player.team}</p>

            <span>
              {player.sport} • {player.role}
            </span>

          </div>

          <button
            className="arrow-button"
            onClick={(event) => {
              event.stopPropagation();
              setSelectedPlayer(player);
            }}
          >
            →
          </button>

        </div>

      ))}

    </div>

  </section>

</div>

);
}

export default Players;

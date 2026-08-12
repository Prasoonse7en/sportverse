import { useEffect, useState } from "react";
import "./App.css";

import LiveMatches from "./pages/LiveMatches";
import Matches from "./pages/Matches";
import Tournaments from "./pages/Tournaments";
import Teams from "./pages/Teams";
import Players from "./pages/Players";
import Sports from "./pages/Sports";

function App() {
const [teams, setTeams] = useState([]);
const [loading, setLoading] = useState(true);
const [page, setPage] = useState("home");

// Load teams from Spring Boot backend
useEffect(() => {
fetch("http://localhost:8080/api/teams")
.then((response) => {
if (!response.ok) {
throw new Error("Failed to fetch teams");
}
return response.json();
})
.then((data) => {
setTeams(data);
setLoading(false);
})
.catch((error) => {
console.error("Error fetching teams:", error);
setLoading(false);
});
}, []);

// LIVE PAGE
if (page === "live") {
return ( <div>
<button
onClick={() => setPage("home")}
style={{
position: "fixed",
top: "15px",
left: "15px",
zIndex: 9999,
padding: "10px 16px",
border: "none",
borderRadius: "6px",
background: "#5e6ad2",
color: "white",
cursor: "pointer",
fontWeight: "600",
}}
>
← Back to Home </button>

```
    <LiveMatches />
  </div>
);


}

// MATCHES PAGE
if (page === "matches") {
return ( <div>
<button
onClick={() => setPage("home")}
style={{
position: "fixed",
top: "15px",
left: "15px",
zIndex: 9999,
padding: "10px 16px",
border: "none",
borderRadius: "6px",
background: "#5e6ad2",
color: "white",
cursor: "pointer",
fontWeight: "600",
}}
>
← Back to Home </button>

    <Matches />
  </div>
);

}

// SPORTS PAGE
if (page === "sports") {
return ( <div>
<button
onClick={() => setPage("home")}
style={{
position: "fixed",
top: "15px",
left: "15px",
zIndex: 9999,
padding: "10px 16px",
border: "none",
borderRadius: "6px",
background: "#5e6ad2",
color: "white",
cursor: "pointer",
fontWeight: "600",
}}
>
← Back to Home </button>


    <Sports />
  </div>
);

}

// TOURNAMENTS PAGE
if (page === "tournaments") {
return ( <div>
<button
onClick={() => setPage("home")}
style={{
position: "fixed",
top: "15px",
left: "15px",
zIndex: 9999,
padding: "10px 16px",
border: "none",
borderRadius: "6px",
background: "#5e6ad2",
color: "white",
cursor: "pointer",
fontWeight: "600",
}}
>
← Back to Home </button>

    <Tournaments />
  </div>
);

}

// TEAMS PAGE
if (page === "teams") {
return <Teams onBackHome={() => setPage("home")} />;
}

// PLAYERS PAGE
if (page === "players") {
return <Players />;
}

// HOME PAGE
return ( <div className="app">
{/* SIDEBAR */} <aside className="sidebar">
{/* BRAND */} <div className="brand"> <div className="brand-logo">🏆</div> <span>SportVerse</span> </div>


    {/* NAVIGATION */}
    <nav className="sidebar-nav">
      <p className="nav-label">MAIN</p>

      <button
        className={`nav-item ${page === "home" ? "active" : ""}`}
        onClick={() => setPage("home")}
      >
        <span>⌂</span>
        Home
      </button>

      <button className="nav-item" onClick={() => setPage("live")}>
        <span>🔴</span>
        Live
      </button>

      <button className="nav-item" onClick={() => setPage("matches")}>
        <span>◉</span>
        Matches
      </button>

      <button className="nav-item" onClick={() => setPage("sports")}>
        <span>⚽</span>
        Sports
      </button>

      <button className="nav-item" onClick={() => setPage("teams")}>
        <span>👥</span>
        Teams
      </button>

      <button className="nav-item" onClick={() => setPage("players")}>
        <span>👤</span>
        Players
      </button>

      <button
        className="nav-item"
        onClick={() => setPage("tournaments")}
      >
        <span>🏆</span>
        Tournaments
      </button>

      <p className="nav-label explore-label">EXPLORE</p>

      <button className="nav-item" onClick={() => setPage("sports")}>
        <span>🏏</span>
        Cricket
      </button>

      <button className="nav-item" onClick={() => setPage("sports")}>
        <span>⚽</span>
        Football
      </button>

      <button className="nav-item" onClick={() => setPage("sports")}>
        <span>🏀</span>
        Basketball
      </button>

      <button className="nav-item" onClick={() => setPage("sports")}>
        <span>🏐</span>
        Volleyball
      </button>

      <button className="nav-item" onClick={() => setPage("sports")}>
        <span>🎾</span>
        Badminton
      </button>
    </nav>

    {/* BOTTOM NAV */}
    <div className="sidebar-bottom">
      <button className="nav-item">
        <span>⚙</span>
        Settings
      </button>

      <button className="nav-item">
        <span>●</span>
        Profile
      </button>
    </div>
  </aside>

  {/* MAIN AREA */}
  <div className="main-area">
    {/* TOP BAR */}
    <header className="topbar">
      <div className="breadcrumb">
        Home
        <span>›</span>
        Dashboard
      </div>

      <div className="top-actions">
        <button className="search-box">
          🔍
          <span>Search</span>
          <kbd>Ctrl K</kbd>
        </button>

        <button className="icon-button">🔔</button>

        <div className="avatar">P</div>
      </div>
    </header>

    {/* HOME CONTENT */}
    <main className="page">
      {/* HEADER */}
      <section className="page-heading">
        <p className="eyebrow">SPORTVERSE</p>

        <h1>Good evening</h1>

        <p>
          Follow the sports and matches that matter to you.
        </p>
      </section>

      {/* LIVE NOW */}
      <section className="section">
        <div className="section-header">
          <h2>Live Now</h2>

          <button
            className="view-all"
            onClick={() => setPage("live")}
          >
            View all →
          </button>
        </div>

        <div className="live-grid">
          {/* CRICKET */}
          <div className="match-card">
            <div className="match-top">
              <span className="live-badge">● LIVE</span>
              <span>🏏 IPL</span>
            </div>

            <div className="teams">
              <div>
                <strong>RCB</strong>
                <span>159/4</span>
              </div>

              <div className="vs">VS</div>

              <div>
                <strong>MI</strong>
                <span>0/0</span>
              </div>
            </div>

            <div className="match-footer">
              18.5 OV
              <span>CRR 8.48</span>
            </div>
          </div>

          {/* FOOTBALL */}
          <div className="match-card">
            <div className="match-top">
              <span className="live-badge">● LIVE</span>
              <span>⚽ Premier League</span>
            </div>

            <div className="teams">
              <div>
                <strong>Arsenal</strong>
                <span>2</span>
              </div>

              <div className="vs">VS</div>

              <div>
                <strong>Chelsea</strong>
                <span>1</span>
              </div>
            </div>

            <div className="match-footer">
              74'
              <span>Emirates Stadium</span>
            </div>
          </div>
        </div>
      </section>

      {/* SPORTS */}
      <section className="section">
        <div className="section-header">
          <h2>Sports</h2>

          <button
            className="view-all"
            onClick={() => setPage("sports")}
          >
            Explore sports →
          </button>
        </div>

        <div className="filters">
          <button
            className="filter active"
            onClick={() => setPage("sports")}
          >
            All Sports
          </button>

          <button
            className="filter"
            onClick={() => setPage("sports")}
          >
            🏏 Cricket
          </button>

          <button
            className="filter"
            onClick={() => setPage("sports")}
          >
            ⚽ Football
          </button>

          <button
            className="filter"
            onClick={() => setPage("sports")}
          >
            🏀 Basketball
          </button>

          <button
            className="filter"
            onClick={() => setPage("sports")}
          >
            🎾 Tennis
          </button>
        </div>
      </section>

      {/* TEAMS */}
      <section className="section">
        <div className="section-header">
          <div>
            <h2>Teams</h2>

            <p className="section-description">
              Teams connected from your Spring Boot backend.
            </p>
          </div>

          <button
            className="view-all"
            onClick={() => setPage("teams")}
          >
            View all →
          </button>
        </div>

        {loading ? (
          <div className="loading-card">
            Loading teams...
          </div>
        ) : teams.length === 0 ? (
          <div className="loading-card">
            No teams found.
          </div>
        ) : (
          <div className="team-grid">
            {teams.slice(0, 4).map((team) => (
              <div
                className="team-card"
                key={team.id}
                onClick={() => setPage("teams")}
                style={{ cursor: "pointer" }}
              >
                <div className="team-logo">
                  {team.sport?.name === "Cricket"
                    ? "🏏"
                    : team.sport?.name === "Football"
                    ? "⚽"
                    : team.sport?.name === "Basketball"
                    ? "🏀"
                    : "🏆"}
                </div>

                <div className="team-info">
                  <h3>{team.name}</h3>

                  <p>📍 {team.city}</p>

                  <span>
                    {team.sport?.name || "Sport"}
                  </span>
                </div>

                <button
                  className="arrow-button"
                  onClick={(event) => {
                    event.stopPropagation();
                    setPage("teams");
                  }}
                >
                  →
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* UPCOMING MATCHES */}
      <section className="section">
        <div className="section-header">
          <h2>Upcoming Matches</h2>

          <button
            className="view-all"
            onClick={() => setPage("matches")}
          >
            View schedule →
          </button>
        </div>

        <div className="schedule-card">
          <div className="schedule-row">
            <div className="date">
              TODAY
              <strong>19:30</strong>
            </div>

            <div className="schedule-teams">
              <strong>CSK</strong>
              <span>vs</span>
              <strong>KKR</strong>
            </div>

            <div className="tournament">
              IPL
            </div>

            <div className="venue">
              Chepauk Stadium
            </div>
          </div>

          <div className="schedule-row">
            <div className="date">
              TOMORROW
              <strong>15:00</strong>
            </div>

            <div className="schedule-teams">
              <strong>India</strong>
              <span>vs</span>
              <strong>Australia</strong>
            </div>

            <div className="tournament">
              T20 World Cup
            </div>

            <div className="venue">
              Ahmedabad
            </div>
          </div>
        </div>
      </section>
    </main>
  </div>
</div>


);
}

export default App;

import React from "react";

function Sports({ onBackHome }) {
const sports = [
{
icon: "🏏",
name: "Cricket",
matches: "12 Live Matches",
description: "Follow live cricket scores, teams and tournaments.",
},
{
icon: "⚽",
name: "Football",
matches: "8 Live Matches",
description: "Track football matches, scores and competitions.",
},
{
icon: "🏀",
name: "Basketball",
matches: "6 Live Matches",
description: "Follow basketball games and team performances.",
},
{
icon: "🎾",
name: "Tennis",
matches: "5 Live Matches",
description: "Track tennis matches, players and tournaments.",
},
{
icon: "🏐",
name: "Volleyball",
matches: "4 Live Matches",
description: "Follow volleyball matches and competitions.",
},
{
icon: "🏸",
name: "Badminton",
matches: "3 Live Matches",
description: "Follow badminton players, matches and events.",
},
];

return ( <div className="app">

```
  {/* SIDEBAR */}
  <aside className="sidebar">

    <div className="brand">
      <div className="brand-logo">🏆</div>
      <span>SportVerse</span>
    </div>

    <nav className="sidebar-nav">

      <p className="nav-label">MAIN</p>

      <button className="nav-item" onClick={onBackHome}>
        <span>⌂</span>
        Home
      </button>

      <button className="nav-item">
        <span>🔴</span>
        Live
      </button>

      <button className="nav-item">
        <span>◉</span>
        Matches
      </button>

      <button className="nav-item active">
        <span>⚽</span>
        Sports
      </button>

      <button className="nav-item">
        <span>👥</span>
        Teams
      </button>

      <button className="nav-item">
        <span>👤</span>
        Players
      </button>

      <button className="nav-item">
        <span>🏆</span>
        Tournaments
      </button>

      <p className="nav-label explore-label">EXPLORE</p>

      <button className="nav-item">
        <span>🏏</span>
        Cricket
      </button>

      <button className="nav-item">
        <span>⚽</span>
        Football
      </button>

      <button className="nav-item">
        <span>🏀</span>
        Basketball
      </button>

      <button className="nav-item">
        <span>🏐</span>
        Volleyball
      </button>

      <button className="nav-item">
        <span>🏸</span>
        Badminton
      </button>

    </nav>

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
        Sports
      </div>

      <div className="top-actions">

        <button className="search-box">
          🔍
          <span>Search</span>
          <kbd>Ctrl K</kbd>
        </button>

        <button className="icon-button">
          🔔
        </button>

        <div className="avatar">
          P
        </div>

      </div>

    </header>

    {/* PAGE */}
    <main className="page">

      {/* HEADER */}
      <section className="page-heading">

        <p className="eyebrow">
          SPORTVERSE
        </p>

        <h1>
          Explore <span>Sports.</span>
        </h1>

        <p>
          Discover matches, teams and tournaments across every sport.
        </p>

      </section>

      {/* SPORTS */}
      <section className="section">

        <div className="section-header">

          <div>
            <h2>All Sports</h2>

            <p className="section-description">
              Choose a sport to explore its matches and competitions.
            </p>
          </div>

        </div>

        <div className="team-grid">

          {sports.map((sport) => (

            <div className="team-card" key={sport.name}>

              <div className="team-logo">
                {sport.icon}
              </div>

              <div className="team-info">

                <h3>
                  {sport.name}
                </h3>

                <p>
                  {sport.description}
                </p>

                <span>
                  {sport.matches}
                </span>

              </div>

              <button className="arrow-button">
                →
              </button>

            </div>

          ))}

        </div>

      </section>

    </main>

  </div>

</div>

);
}

export default Sports;

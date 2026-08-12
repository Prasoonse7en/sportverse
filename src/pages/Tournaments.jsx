function Tournaments() {
  const tournaments = [
    {
      icon: "🏏",
      name: "SportVerse Premier League",
      sport: "Cricket",
      teams: "12 Teams",
      matches: "48 Matches",
      status: "LIVE",
      progress: "68%",
    },
    {
      icon: "⚽",
      name: "Global Football Cup",
      sport: "Football",
      teams: "24 Teams",
      matches: "52 Matches",
      status: "LIVE",
      progress: "45%",
    },
    {
      icon: "🏀",
      name: "National Basketball League",
      sport: "Basketball",
      teams: "16 Teams",
      matches: "32 Matches",
      status: "UPCOMING",
      progress: "0%",
    },
    {
      icon: "🎾",
      name: "Grand Tennis Championship",
      sport: "Tennis",
      teams: "64 Players",
      matches: "63 Matches",
      status: "UPCOMING",
      progress: "0%",
    },
  ];

  return (
    <div className="app">

      {/* NAVBAR */}
      <header className="navbar">

        <div className="logo">
          <span className="logo-icon">⚡</span>

          <span>
            Sport<span>Verse</span>
          </span>
        </div>

        <nav className="nav-links">
          <a href="/">Home</a>
          <a href="/live">Live</a>
          <a href="#">Sports</a>
          <a className="active" href="/tournaments">
            Tournaments
          </a>
          <a href="#">Teams</a>
        </nav>

        <div className="nav-actions">
          <button className="search-btn">⌕</button>
          <button className="login-btn">Sign In</button>
        </div>

      </header>


      {/* HERO */}

      <section className="tournament-hero">

        <div>
          <span className="section-label">
            🏆 COMPETE • FOLLOW • WIN
          </span>

          <h1>
            Discover
            <br />
            <span>Tournaments.</span>
          </h1>

          <p>
            Follow the biggest competitions, discover upcoming
            tournaments and track every match from start to finish.
          </p>
        </div>

        <div className="trophy-visual">
          <div className="trophy-glow"></div>
          <div className="trophy">🏆</div>
          <span>SPORTVERSE</span>
        </div>

      </section>


      {/* FEATURED */}

      <section className="section">

        <div className="section-heading">

          <div>
            <span className="section-label">
              FEATURED COMPETITIONS
            </span>

            <h2>
              Top <span>Tournaments</span>
            </h2>
          </div>

          <button className="view-all">
            View All →
          </button>

        </div>


        <div className="tournament-grid">

          {tournaments.map((tournament, index) => (

            <div className="tournament-card" key={index}>

              <div className="tournament-card-top">

                <div className="tournament-icon">
                  {tournament.icon}
                </div>

                <span
                  className={
                    tournament.status === "LIVE"
                      ? "tournament-live"
                      : "tournament-upcoming"
                  }
                >
                  {tournament.status}
                </span>

              </div>


              <div className="tournament-info">

                <span className="tournament-sport">
                  {tournament.sport}
                </span>

                <h3>{tournament.name}</h3>

              </div>


              <div className="tournament-stats">

                <div>
                  <strong>{tournament.teams}</strong>
                  <span>Participants</span>
                </div>

                <div>
                  <strong>{tournament.matches}</strong>
                  <span>Total Matches</span>
                </div>

              </div>


              <div className="tournament-progress">

                <div className="progress-header">
                  <span>Tournament Progress</span>
                  <strong>{tournament.progress}</strong>
                </div>

                <div className="tournament-progress-bar">
                  <div
                    style={{
                      width: tournament.progress,
                    }}
                  ></div>
                </div>

              </div>


              <button className="tournament-btn">
                View Tournament →
              </button>

            </div>

          ))}

        </div>

      </section>


      {/* UPCOMING */}

      <section className="section upcoming-section">

        <div className="section-heading">

          <div>
            <span className="section-label">
              MARK YOUR CALENDAR
            </span>

            <h2>
              Upcoming <span>Events</span>
            </h2>
          </div>

        </div>


        <div className="event-list">

          <div className="event-card">

            <div className="event-date">
              <strong>24</strong>
              <span>AUG</span>
            </div>

            <div className="event-info">
              <span>🏏 CRICKET</span>
              <h3>SportVerse Championship</h3>
              <p>12 teams • Ahmedabad</p>
            </div>

            <button className="remind-btn">
              🔔 Remind Me
            </button>

          </div>


          <div className="event-card">

            <div className="event-date">
              <strong>02</strong>
              <span>SEP</span>
            </div>

            <div className="event-info">
              <span>⚽ FOOTBALL</span>
              <h3>Global Football Cup</h3>
              <p>24 teams • Mumbai</p>
            </div>

            <button className="remind-btn">
              🔔 Remind Me
            </button>

          </div>


          <div className="event-card">

            <div className="event-date">
              <strong>15</strong>
              <span>SEP</span>
            </div>

            <div className="event-info">
              <span>🏀 BASKETBALL</span>
              <h3>National Basketball League</h3>
              <p>16 teams • Bengaluru</p>
            </div>

            <button className="remind-btn">
              🔔 Remind Me
            </button>

          </div>

        </div>

      </section>


      {/* FOOTER */}

      <footer>

        <div className="footer-logo">
          ⚡ Sport<span>Verse</span>
        </div>

        <p>
          The home of every sport, every match and every moment.
        </p>

        <span>
          © 2026 SportVerse. Built for sports lovers.
        </span>

      </footer>

    </div>
  );
}

export default Tournaments;
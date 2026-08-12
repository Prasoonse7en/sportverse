
import { useEffect, useState } from "react";

function Teams({ onBackHome }) {
  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedTeam, setSelectedTeam] = useState(null);
  const [following, setFollowing] = useState(false);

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
        setError("Unable to load teams. Please check the backend.");
        setLoading(false);
      });
  }, []);

  const getTeamDetails = (team) => {
    const details = {
      "Royal Challengers Bangalore": {
        wins: 8,
        losses: 4,
        matches: 12,

        players: [
          { name: "Virat Kohli", role: "Batter" },
          { name: "Rajat Patidar", role: "Batter" },
          { name: "Jitesh Sharma", role: "Wicket Keeper" },
          { name: "Bhuvneshwar Kumar", role: "Bowler" },
          { name: "Krunal Pandya", role: "All Rounder" },
        ],

        recentMatches: [
          {
            opponent: "Mumbai Indians",
            result: "WIN",
            description: "RCB won by 5 wickets",
          },
          {
            opponent: "Chennai Super Kings",
            result: "WIN",
            description: "RCB won by 3 wickets",
          },
          {
            opponent: "Gujarat Titans",
            result: "LOSS",
            description: "RCB lost by 6 wickets",
          },
        ],
      },

      "Mumbai Indians": {
        wins: 7,
        losses: 5,
        matches: 12,

        players: [
          { name: "Rohit Sharma", role: "Batter" },
          { name: "Suryakumar Yadav", role: "Batter" },
          { name: "Hardik Pandya", role: "All Rounder" },
          { name: "Jasprit Bumrah", role: "Bowler" },
          { name: "Tilak Varma", role: "Batter" },
        ],

        recentMatches: [
          {
            opponent: "Royal Challengers Bangalore",
            result: "LOSS",
            description: "MI lost by 5 wickets",
          },
          {
            opponent: "Chennai Super Kings",
            result: "WIN",
            description: "MI won by 6 wickets",
          },
          {
            opponent: "Gujarat Titans",
            result: "WIN",
            description: "MI won by 4 runs",
          },
        ],
      },

      "Chennai Super Kings": {
        wins: 6,
        losses: 6,
        matches: 12,

        players: [
          { name: "MS Dhoni", role: "Wicket Keeper" },
          { name: "Ruturaj Gaikwad", role: "Batter" },
          { name: "Ravindra Jadeja", role: "All Rounder" },
          { name: "Shivam Dube", role: "All Rounder" },
          { name: "Matheesha Pathirana", role: "Bowler" },
        ],

        recentMatches: [
          {
            opponent: "Royal Challengers Bangalore",
            result: "LOSS",
            description: "CSK lost by 3 wickets",
          },
          {
            opponent: "Mumbai Indians",
            result: "LOSS",
            description: "CSK lost by 6 wickets",
          },
          {
            opponent: "Gujarat Titans",
            result: "WIN",
            description: "CSK won by 7 wickets",
          },
        ],
      },

      "Gujarat Titans": {
        wins: 8,
        losses: 4,
        matches: 12,

        players: [
          { name: "Shubman Gill", role: "Batter" },
          { name: "Rashid Khan", role: "Bowler" },
          { name: "Sai Sudharsan", role: "Batter" },
          { name: "Mohammed Siraj", role: "Bowler" },
          { name: "Washington Sundar", role: "All Rounder" },
        ],

        recentMatches: [
          {
            opponent: "Royal Challengers Bangalore",
            result: "WIN",
            description: "GT won by 6 wickets",
          },
          {
            opponent: "Mumbai Indians",
            result: "LOSS",
            description: "GT lost by 4 runs",
          },
          {
            opponent: "Chennai Super Kings",
            result: "LOSS",
            description: "GT lost by 7 wickets",
          },
        ],
      },
    };

    return {
      ...team,
      ...(details[team.name] || {
        wins: 0,
        losses: 0,
        matches: 0,
        players: [],
        recentMatches: [],
      }),
    };
  };

  const getSportIcon = (sportName) => {
    if (sportName === "Cricket") return "🏏";
    if (sportName === "Football") return "⚽";
    if (sportName === "Basketball") return "🏀";

    return "🏆";
  };

  // =====================================================
  // TEAM DETAILS PAGE
  // =====================================================

  if (selectedTeam) {
    const details = getTeamDetails(selectedTeam);
    const sportIcon = getSportIcon(details.sport?.name);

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
            <button onClick={onBackHome}>Home</button>
            <button>Live</button>
            <button>Sports</button>
            <button>Tournaments</button>
            <button className="active">Teams</button>
          </nav>

          <div className="nav-actions">
            <button className="search-btn">⌕</button>
            <button className="login-btn">Sign In</button>
          </div>

        </header>

        {/* BACK BUTTON */}
        <div style={{ padding: "20px 40px 0" }}>
          <button
            onClick={() => {
              setSelectedTeam(null);
              setFollowing(false);
            }}
            style={{
              padding: "10px 18px",
              border: "none",
              borderRadius: "8px",
              background: "#5e6ad2",
              color: "white",
              cursor: "pointer",
              fontWeight: "600",
            }}
          >
            ← Back to Teams
          </button>
        </div>

        {/* TEAM HEADER */}
        <section className="live-page-header">

          <span className="section-label">
            {sportIcon} TEAM PROFILE
          </span>

          <h1>{details.name}</h1>

          <p>
            {details.sport?.name || "Sport"} team • 📍 {details.city}
          </p>

          {/* FOLLOW BUTTON */}
          <button
            onClick={() => setFollowing(!following)}
            style={{
              marginTop: "20px",
              padding: "12px 24px",
              border: "none",
              borderRadius: "8px",
              background: following ? "#22c55e" : "#5e6ad2",
              color: "white",
              cursor: "pointer",
              fontWeight: "600",
              fontSize: "15px",
            }}
          >
            {following ? "✓ Following Team" : "⭐ Follow Team"}
          </button>

        </section>

        {/* SEASON STATS */}
        <section className="section">

          <div className="section-heading">
            <div>

              <span className="section-label">
                TEAM PERFORMANCE
              </span>

              <h2>
                Season <span>Stats</span>
              </h2>

            </div>
          </div>

          <div className="team-grid">

            {/* MATCHES */}
            <div className="team-card">

              <div className="team-logo">
                🎯
              </div>

              <div className="team-info">
                <span>MATCHES</span>
                <h3>{details.matches}</h3>
              </div>

            </div>

            {/* WINS */}
            <div className="team-card">

              <div className="team-logo">
                ✅
              </div>

              <div className="team-info">
                <span>WINS</span>
                <h3>{details.wins}</h3>
              </div>

            </div>

            {/* LOSSES */}
            <div className="team-card">

              <div className="team-logo">
                ❌
              </div>

              <div className="team-info">
                <span>LOSSES</span>
                <h3>{details.losses}</h3>
              </div>

            </div>

            {/* WIN RATE */}
            <div className="team-card">

              <div className="team-logo">
                📈
              </div>

              <div className="team-info">

                <span>WIN RATE</span>

                <h3>
                  {details.matches > 0
                    ? Math.round(
                        (details.wins / details.matches) * 100
                      )
                    : 0}
                  %
                </h3>

              </div>

            </div>

          </div>

        </section>

        {/* RECENT MATCHES */}
        <section className="section">

          <div className="section-heading">

            <div>

              <span className="section-label">
                MATCH HISTORY
              </span>

              <h2>
                Recent <span>Matches</span>
              </h2>

            </div>

          </div>

          {details.recentMatches.length === 0 ? (

            <div className="loading-card">
              Match information coming soon.
            </div>

          ) : (

            <div className="team-grid">

              {details.recentMatches.map((match, index) => (

                <div
                  className="team-card"
                  key={index}
                >

                  <div className="team-logo">
                    🏏
                  </div>

                  <div className="team-info">

                    <span>
                      CRICKET • COMPLETED
                    </span>

                    <h3>
                      {details.name} vs {match.opponent}
                    </h3>

                    <p>
                      {match.description}
                    </p>

                  </div>

                  <div
                    style={{
                      color:
                        match.result === "WIN"
                          ? "#22c55e"
                          : "#ef4444",
                      fontWeight: "700",
                      marginLeft: "auto",
                    }}
                  >
                    {match.result}
                  </div>

                </div>

              ))}

            </div>

          )}

        </section>

        {/* PLAYERS */}
        <section className="section">

          <div className="section-heading">

            <div>

              <span className="section-label">
                SQUAD
              </span>

              <h2>
                Team <span>Players</span>
              </h2>

            </div>

          </div>

          {details.players.length === 0 ? (

            <div className="loading-card">
              Player information coming soon.
            </div>

          ) : (

            <div className="team-grid">

              {details.players.map((player, index) => (

                <div
                  className="team-card"
                  key={index}
                >

                  <div className="team-logo">
                    👤
                  </div>

                  <div className="team-info">

                    <span>
                      {player.role}
                    </span>

                    <h3>
                      {player.name}
                    </h3>

                  </div>

                </div>

              ))}

            </div>

          )}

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

  // =====================================================
  // TEAMS LIST PAGE
  // =====================================================

  return (
    <div className="app">

      {/* NAVBAR */}
      <header className="navbar">

        <div className="logo">

          <span className="logo-icon">
            ⚡
          </span>

          <span>
            Sport<span>Verse</span>
          </span>

        </div>

        <nav className="nav-links">

          <button onClick={onBackHome}>
            Home
          </button>

          <button>
            Live
          </button>

          <button>
            Sports
          </button>

          <button>
            Tournaments
          </button>

          <button className="active">
            Teams
          </button>

        </nav>

        <div className="nav-actions">

          <button className="search-btn">
            ⌕
          </button>

          <button className="login-btn">
            Sign In
          </button>

        </div>

      </header>

      {/* BACK BUTTON */}
      <div style={{ padding: "20px 40px 0" }}>

        <button
          onClick={onBackHome}
          style={{
            padding: "10px 18px",
            border: "none",
            borderRadius: "8px",
            background: "#5e6ad2",
            color: "white",
            cursor: "pointer",
            fontWeight: "600",
          }}
        >
          ← Back to Home
        </button>

      </div>

      {/* PAGE HEADER */}
      <section className="live-page-header">

        <span className="section-label">
          👥 SPORTVERSE TEAMS
        </span>

        <h1>
          Discover <span>Teams</span>
        </h1>

        <p>
          Explore teams connected to SportVerse and follow their
          matches, players and performance.
        </p>

      </section>

      {/* TEAMS */}
      <section className="section">

        <div className="section-heading">

          <div>

            <span className="section-label">
              ALL TEAMS
            </span>

            <h2>
              Sport <span>Teams</span>
            </h2>

          </div>

        </div>

        {/* LOADING */}
        {loading && (

          <div className="loading-card">
            Loading teams...
          </div>

        )}

        {/* ERROR */}
        {!loading && error && (

          <div className="loading-card">
            {error}
          </div>

        )}

        {/* NO TEAMS */}
        {!loading &&
          !error &&
          teams.length === 0 && (

            <div className="loading-card">
              No teams found.
            </div>

          )}

        {/* TEAM LIST */}
        {!loading &&
          !error &&
          teams.length > 0 && (

            <div className="team-grid">

              {teams.map((team) => (

                <div
                  className="team-card"
                  key={team.id}
                  onClick={() => setSelectedTeam(team)}
                  style={{ cursor: "pointer" }}
                >

                  <div className="team-logo">

                    {getSportIcon(
                      team.sport?.name
                    )}

                  </div>

                  <div className="team-info">

                    <span>
                      {team.sport?.name || "Sport"}
                    </span>

                    <h3>
                      {team.name}
                    </h3>

                    <p>
                      📍 {team.city}
                    </p>

                  </div>

                  <button
                    className="arrow-button"
                    onClick={(event) => {

                      event.stopPropagation();

                      setSelectedTeam(team);

                    }}
                  >
                    →
                  </button>

                </div>

              ))}

            </div>

          )}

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

export default Teams;


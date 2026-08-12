
import { useEffect, useState } from "react";
import LiveMatchDetails from "./LiveMatchDetails";

function LiveMatches() {
  const [matches, setMatches] = useState([]);
  const [scores, setScores] = useState({});
  const [selectedMatchId, setSelectedMatchId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("http://localhost:8080/api/matches")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch matches");
        }

        return response.json();
      })
      .then(async (data) => {
        const liveMatches = data.filter(
          (match) => match.status === "LIVE"
        );

        setMatches(liveMatches);

        const scoreResults = {};

        for (const match of liveMatches) {
          try {
            const scoreResponse = await fetch(
              `http://localhost:8080/api/scores/match/${match.id}`
            );

            if (scoreResponse.ok) {
              const scoreData = await scoreResponse.json();
              scoreResults[match.id] = scoreData;
            }
          } catch (scoreError) {
            console.error(
              `Error fetching score for match ${match.id}:`,
              scoreError
            );
          }
        }

        setScores(scoreResults);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching live matches:", error);
        setError("Unable to load live matches from backend.");
        setLoading(false);
      });
  }, []);

  const getSportIcon = (sportName) => {
    if (sportName === "Cricket") return "🏏";
    if (sportName === "Football") return "⚽";
    if (sportName === "Basketball") return "🏀";
    if (sportName === "Tennis") return "🎾";
    if (sportName === "Volleyball") return "🏐";

    return "🏆";
  };

  const getTeamScore = (score, teamNumber) => {
    if (!score) {
      return "—";
    }

    if (teamNumber === 1) {
      return `${score.team1Runs}/${score.team1Wickets}`;
    }

    return `${score.team2Runs}/${score.team2Wickets}`;
  };

  const getOvers = (score) => {
    if (!score) {
      return "LIVE";
    }

    return `${score.team1Overs} Overs`;
  };

  // Open match details page
  if (selectedMatchId) {
    return (
      <LiveMatchDetails
        matchId={selectedMatchId}
        onBack={() => setSelectedMatchId(null)}
      />
    );
  }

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

          <a className="active" href="/live">
            Live
          </a>

          <a href="#">Sports</a>

          <a href="#">Tournaments</a>

          <a href="#">Teams</a>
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

      {/* PAGE HEADER */}
      <section className="live-page-header">

        <span className="section-label">
          ● HAPPENING RIGHT NOW
        </span>

        <h1>
          Live <span>Matches</span>
        </h1>

        <p>
          Follow live scores, match statistics and updates
          from sports happening around the world.
        </p>

      </section>

      {/* FILTERS */}
      <div className="match-filters">

        <button className="filter active-filter">
          All Sports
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

      {/* MATCH LIST */}
      <section className="live-match-list">

        {loading && (
          <div className="loading-card">
            Loading live matches...
          </div>
        )}

        {error && (
          <div className="loading-card">
            {error}
          </div>
        )}

        {!loading && !error && matches.length === 0 && (
          <div className="loading-card">
            No live matches currently.
          </div>
        )}

        {!loading &&
          !error &&
          matches.map((match, index) => {

            const sportName =
              match.sport?.name || "Sport";

            const team1Name =
              match.team1?.name || "Team 1";

            const team2Name =
              match.team2?.name || "Team 2";

            const score =
              scores[match.id];

            return (
              <div
                className="large-match-card"
                key={match.id}
              >

                {/* TOP */}
                <div className="large-match-top">

                  <span className="live">
                    ● LIVE
                  </span>

                  <span className="match-sport">
                    {getSportIcon(sportName)} {sportName}
                  </span>

                  <span className="watching">
                    👁 {10 + index * 4}K watching
                  </span>

                </div>

                {/* MATCH CONTENT */}
                <div className="large-match-content">

                  {/* TEAM 1 */}
                  <div className="large-team">

                    <div className="large-team-logo">
                      {team1Name.charAt(0)}
                    </div>

                    <h2>
                      {team1Name}
                    </h2>

                  </div>

                  {/* SCORE */}
                  <div className="large-score">

                    <div>

                      <strong>
                        {getTeamScore(score, 1)}
                      </strong>

                      <span>
                        VS
                      </span>

                      <strong>
                        {getTeamScore(score, 2)}
                      </strong>

                    </div>

                    <small>
                      {getOvers(score)}
                    </small>

                  </div>

                  {/* TEAM 2 */}
                  <div className="large-team">

                    <div className="large-team-logo">
                      {team2Name.charAt(0)}
                    </div>

                    <h2>
                      {team2Name}
                    </h2>

                  </div>

                </div>

                {/* BOTTOM */}
                <div className="large-match-bottom">

                  <span>
                    🏆 {match.tournament?.name || "Tournament"}
                  </span>

                  <span>
                    📍 {match.venue?.name || "Venue"}
                  </span>

                  <button
                    className="watch-btn"
                    onClick={() => setSelectedMatchId(match.id)}
                  >
                    ▶ Watch Match
                  </button>

                </div>

              </div>
            );
          })}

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

export default LiveMatches;
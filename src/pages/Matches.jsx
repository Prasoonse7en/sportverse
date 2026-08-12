
import { useEffect, useState } from "react";

function Matches() {
  const [matches, setMatches] = useState([]);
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
      .then((data) => {
        setMatches(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching matches:", error);
        setError("Unable to load matches from backend.");
        setLoading(false);
      });
  }, []);

  return (
    <div className="matches-page">

      {/* HEADER */}
      <section className="matches-header">

        <span className="section-label">
          MATCH CENTER
        </span>

        <h1>
          All <span>Matches.</span>
        </h1>

        <p>
          Browse upcoming matches, schedules and fixtures across every sport.
        </p>

      </section>

      {/* FILTERS */}
      <div className="match-filters">

        <button className="filter active-filter">
          All Matches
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

      {/* MATCH SECTION */}
      <section className="matches-section">

        <div className="matches-section-header">

          <div>

            <span className="section-label">
              SCHEDULE
            </span>

            <h2>
              Upcoming Matches
            </h2>

          </div>

          <span className="match-count">
            {matches.length} Matches
          </span>

        </div>

        {/* LOADING */}
        {loading && (
          <div className="loading-card">
            Loading matches...
          </div>
        )}

        {/* ERROR */}
        {!loading && error && (
          <div className="loading-card">
            {error}
          </div>
        )}

        {/* NO MATCHES */}
        {!loading && !error && matches.length === 0 && (
          <div className="loading-card">
            No matches found in the database.
          </div>
        )}

        {/* MATCH LIST */}
        {!loading && !error && matches.length > 0 && (

          <div className="matches-list">

            {matches.map((match) => (

              <div
                className="match-row"
                key={match.id}
              >

                {/* DATE */}
                <div className="match-date">

                  <span>
                    {match.matchDate
                      ? new Date(match.matchDate).toLocaleDateString(
                          "en-IN",
                          {
                            day: "2-digit",
                            month: "short",
                          }
                        )
                      : "DATE"}
                  </span>

                  <strong>
                    {match.matchDate
                      ? new Date(match.matchDate).toLocaleTimeString(
                          "en-IN",
                          {
                            hour: "2-digit",
                            minute: "2-digit",
                          }
                        )
                      : "--:--"}
                  </strong>

                </div>

                {/* SPORT */}
                <div className="match-sport">

                  {match.sport?.name === "Cricket"
                    ? "🏏 Cricket"
                    : match.sport?.name === "Football"
                    ? "⚽ Football"
                    : match.sport?.name === "Basketball"
                    ? "🏀 Basketball"
                    : match.sport?.name === "Tennis"
                    ? "🎾 Tennis"
                    : match.sport?.name || "🏆 Sport"}

                </div>

                {/* TEAMS */}
                <div className="match-teams">

                  <strong>
                    {match.team1?.name || "Team 1"}
                  </strong>

                  <span>
                    VS
                  </span>

                  <strong>
                    {match.team2?.name || "Team 2"}
                  </strong>

                </div>

                {/* DETAILS */}
                <div className="match-details">

                  <span>
                    {match.tournament?.name || "Tournament"}
                  </span>

                  <small>
                    📍 {match.venue?.name || "Venue"}
                  </small>

                </div>

                {/* STATUS */}
                <div className="match-status">

                  <span>
                    {match.status || "SCHEDULED"}
                  </span>

                  <button>
                    View →
                  </button>

                </div>

              </div>

            ))}

          </div>

        )}

      </section>

    </div>
  );
}

export default Matches;

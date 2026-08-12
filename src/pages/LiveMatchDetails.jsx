
import { useEffect, useState } from "react";

function LiveMatchDetails({ matchId }) {
  const [match, setMatch] = useState(null);
  const [score, setScore] = useState(null);
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadLiveData = async () => {
    try {
      const matchResponse = await fetch(
        `http://localhost:8080/api/matches/${matchId}`
      );

      if (!matchResponse.ok) {
        throw new Error("Failed to load match");
      }

      const matchData = await matchResponse.json();
      setMatch(matchData);

      const scoreResponse = await fetch(
        `http://localhost:8080/api/scores/match/${matchId}`
      );

      if (scoreResponse.ok) {
        const scoreData = await scoreResponse.json();
        setScore(scoreData);
      }

      const eventsResponse = await fetch(
        `http://localhost:8080/api/match-events/match/${matchId}`
      );

      if (eventsResponse.ok) {
        const eventsData = await eventsResponse.json();
        setEvents(eventsData);
      }

      setError("");
      setLoading(false);
    } catch (err) {
      console.error("Error loading live match:", err);
      setError("Unable to load live match data.");
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!matchId) {
      return;
    }

    loadLiveData();

    const refreshInterval = setInterval(() => {
      loadLiveData();
    }, 5000);

    return () => {
      clearInterval(refreshInterval);
    };
  }, [matchId]);

  if (loading) {
    return (
      <div className="app">
        <div className="loading-card">
          Loading live match...
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="app">
        <div className="loading-card">
          {error}
        </div>
      </div>
    );
  }

  if (!match) {
    return (
      <div className="app">
        <div className="loading-card">
          Match not found.
        </div>
      </div>
    );
  }

  const team1Name = match.team1?.name || "Team 1";
  const team2Name = match.team2?.name || "Team 2";
  const sportName = match.sport?.name || "Sport";

  const team1Score = score
    ? `${score.team1Runs}/${score.team1Wickets}`
    : "—";

  const team2Score = score
    ? `${score.team2Runs}/${score.team2Wickets}`
    : "—";

  const team1Overs = score
    ? `${score.team1Overs} Overs`
    : "—";

  const team2Overs = score
    ? `${score.team2Overs} Overs`
    : "—";

  const openPlayerProfile = (playerName) => {
    window.dispatchEvent(
      new CustomEvent("open-player-profile", {
        detail: {
          playerName: playerName,
        },
      })
    );
  };

  return (
    <div className="app">

      {/* BACK BUTTON */}
      <div style={{ padding: "20px" }}>
        <button
          className="view-all"
          onClick={() => window.history.back()}
        >
          ← Back to Live Matches
        </button>
      </div>

      {/* MATCH HEADER */}
      <section className="live-page-header">

        <span className="section-label">
          ● LIVE MATCH
        </span>

        <h1>
          {team1Name} <span>VS</span> {team2Name}
        </h1>

        <p>
          {match.tournament?.name || "Tournament"}
          {" • "}
          {match.venue?.name || "Venue"}
        </p>

        <small>
          🔄 Live score updates automatically every 5 seconds
        </small>

      </section>

      {/* MATCH CARD */}
      <section className="live-match-list">

        <div className="large-match-card">

          <div className="large-match-top">

            <span className="live">
              ● LIVE
            </span>

            <span className="match-sport">
              {sportName === "Cricket" && "🏏"}
              {sportName === "Football" && "⚽"}
              {sportName === "Basketball" && "🏀"}
              {sportName === "Tennis" && "🎾"}
              {" "}
              {sportName}
            </span>

            <span className="watching">
              🔄 Updating
            </span>

          </div>

          {/* TEAMS + SCORE */}
          <div className="large-match-content">

            <div className="large-team">

              <div className="large-team-logo">
                {team1Name.charAt(0)}
              </div>

              <h2>
                {team1Name}
              </h2>

            </div>

            <div className="large-score">

              <div>

                <strong>
                  {team1Score}
                </strong>

                <span>
                  VS
                </span>

                <strong>
                  {team2Score}
                </strong>

              </div>

              <small>
                {team1Overs}
              </small>

            </div>

            <div className="large-team">

              <div className="large-team-logo">
                {team2Name.charAt(0)}
              </div>

              <h2>
                {team2Name}
              </h2>

            </div>

          </div>

          {/* MATCH INFO */}
          <div className="large-match-bottom">

            <span>
              🏟️ {match.venue?.name || "Venue"}
            </span>

            <span>
              🏆 {match.tournament?.name || "Tournament"}
            </span>

          </div>

        </div>

      </section>

      {/* SCORECARD */}
      <section className="section">

        <div className="section-header">

          <h2>
            📊 Scorecard
          </h2>

        </div>

        <div className="team-grid">

          {/* TEAM 1 */}
          <div className="team-card">

            <div className="team-logo">
              {team1Name.charAt(0)}
            </div>

            <div className="team-info">

              <h3>
                {team1Name}
              </h3>

              <strong>
                {team1Score}
              </strong>

              <p>
                {team1Overs}
              </p>

            </div>

          </div>

          {/* TEAM 2 */}
          <div className="team-card">

            <div className="team-logo">
              {team2Name.charAt(0)}
            </div>

            <div className="team-info">

              <h3>
                {team2Name}
              </h3>

              <strong>
                {team2Score}
              </strong>

              <p>
                {team2Overs}
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* LIVE EVENTS */}
      <section className="section">

        <div className="section-header">

          <h2>
            ⚡ Live Match Events
          </h2>

          <span>
            🔴 LIVE
          </span>

        </div>

        {events.length === 0 ? (

          <div className="loading-card">
            No match events yet.
          </div>

        ) : (

          <div className="schedule-card">

            {events
              .slice()
              .reverse()
              .map((event) => (

                <div
                  className="schedule-row"
                  key={event.id}
                >

                  <div className="date">

                    <strong>
                      {event.eventTime}
                    </strong>

                    <span>
                      OV
                    </span>

                  </div>

                  <div className="schedule-teams">

                    <strong>
                      {event.eventType}
                    </strong>

                    <span>
                      {event.description}
                    </span>

                  </div>

                  <div className="tournament">

                    {event.player?.name ? (

                      <button
                        className="view-all"
                        onClick={() =>
                          openPlayerProfile(event.player.name)
                        }
                        style={{
                          border: "none",
                          background: "transparent",
                          padding: 0,
                          cursor: "pointer",
                          fontWeight: "700",
                        }}
                      >
                        {event.player.name}
                      </button>

                    ) : (

                      "Player"

                    )}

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

export default LiveMatchDetails;

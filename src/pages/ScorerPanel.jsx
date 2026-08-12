
import { useEffect, useState } from "react";

function ScorerPanel() {
  const [matches, setMatches] = useState([]);
  const [players, setPlayers] = useState([]);

  const [selectedMatchId, setSelectedMatchId] = useState("");
  const [score, setScore] = useState(null);

  const [playerId, setPlayerId] = useState("");
  const [description, setDescription] = useState("");

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [processing, setProcessing] = useState(false);

  // =========================================================
  // LOAD MATCHES
  // =========================================================

  useEffect(() => {
    const loadMatches = async () => {
      try {
        const response = await fetch(
          "http://localhost:8080/api/matches"
        );

        if (!response.ok) {
          throw new Error("Failed to load matches");
        }

        const data = await response.json();

        setMatches(data);

        if (data.length > 0) {
          setSelectedMatchId(String(data[0].id));
        }
      } catch (err) {
        console.error(err);
        setError("Unable to load matches from backend.");
      }
    };

    loadMatches();
  }, []);

  // =========================================================
  // LOAD PLAYERS
  // =========================================================

  useEffect(() => {
    const loadPlayers = async () => {
      try {
        const response = await fetch(
          "http://localhost:8080/api/players"
        );

        if (!response.ok) {
          throw new Error("Failed to load players");
        }

        const data = await response.json();

        setPlayers(data);
      } catch (err) {
        console.error(err);
        setError("Unable to load players.");
      }
    };

    loadPlayers();
  }, []);

  // =========================================================
  // LOAD SCORE
  // =========================================================

  useEffect(() => {
    if (!selectedMatchId) {
      return;
    }

    loadScore(selectedMatchId);
  }, [selectedMatchId]);

  const loadScore = async (matchId) => {
    try {
      const response = await fetch(
        `http://localhost:8080/api/scores/match/${matchId}`
      );

      if (!response.ok) {
        throw new Error("Score not found");
      }

      const data = await response.json();

      setScore(data);
      setError("");
    } catch (err) {
      console.error(err);
      setScore(null);
      setError("Score not found for this match.");
    }
  };

  // =========================================================
  // CALCULATE NEXT CRICKET OVER
  // =========================================================

  const calculateNextOver = (currentOvers) => {
    const numericOvers = Number(currentOvers || 0);

    const wholeOvers = Math.floor(numericOvers);

    const currentBalls = Math.round(
      (numericOvers - wholeOvers) * 10
    );

    let nextBalls = currentBalls + 1;
    let nextWholeOvers = wholeOvers;

    if (nextBalls >= 6) {
      nextWholeOvers += 1;
      nextBalls = 0;
    }

    return Number(`${nextWholeOvers}.${nextBalls}`);
  };

  // =========================================================
  // QUICK SCORING
  // =========================================================

  const updateScore = async (
    runAmount,
    wicketAmount,
    eventType
  ) => {
    if (!score) {
      setError("No score found for this match.");
      return;
    }

    if (!selectedMatchId) {
      setError("Please select a match.");
      return;
    }

    try {
      setProcessing(true);
      setMessage("");
      setError("");

      // -----------------------------------------
      // NEW SCORE
      // -----------------------------------------

      const newRuns =
        Number(score.team1Runs || 0) +
        Number(runAmount || 0);

      const newWickets =
        Number(score.team1Wickets || 0) +
        Number(wicketAmount || 0);

      const newOvers = calculateNextOver(
        score.team1Overs
      );

      // -----------------------------------------
      // UPDATE SCORE IN BACKEND
      // -----------------------------------------

      const scoreResponse = await fetch(
        `http://localhost:8080/api/scores/${score.id}`,
        {
          method: "PUT",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            team1Runs: newRuns,
            team1Wickets: newWickets,
            team1Overs: newOvers,

            team2Runs: score.team2Runs,
            team2Wickets: score.team2Wickets,
            team2Overs: score.team2Overs,
          }),
        }
      );

      if (!scoreResponse.ok) {
        throw new Error("Score update failed");
      }

      const updatedScore = await scoreResponse.json();

      setScore(updatedScore);

      // -----------------------------------------
      // EVENT DESCRIPTION
      // -----------------------------------------

      let eventDescription = description.trim();

      if (!eventDescription) {
        if (eventType === "FOUR") {
          eventDescription = "Boundary scored";
        } else if (eventType === "SIX") {
          eventDescription = "Six scored";
        } else if (eventType === "WICKET") {
          eventDescription = "Wicket taken";
        } else if (eventType === "DOT") {
          eventDescription = "Dot ball";
        } else {
          eventDescription = `${runAmount} run scored`;
        }
      }

      // -----------------------------------------
      // ADD MATCH EVENT
      // -----------------------------------------

      const eventResponse = await fetch(
        "http://localhost:8080/api/match-events",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            match: {
              id: Number(selectedMatchId),
            },

            player: playerId
              ? {
                  id: Number(playerId),
                }
              : null,

            team: null,

            eventType: eventType,

            description: eventDescription,

            eventTime: newOvers,
          }),
        }
      );

      if (!eventResponse.ok) {
        console.warn(
          "Score updated, but match event could not be created."
        );
      }

      // -----------------------------------------
      // CLEAR DESCRIPTION
      // -----------------------------------------

      setDescription("");

      // -----------------------------------------
      // SUCCESS MESSAGE
      // -----------------------------------------

      setMessage(
        `✅ ${eventType} recorded successfully. Score: ${newRuns}/${newWickets} (${newOvers} overs)`
      );

    } catch (err) {
      console.error(err);

      setError(
        "Unable to update live score. Check that the backend is running."
      );
    } finally {
      setProcessing(false);
    }
  };

  // =========================================================
  // SELECTED MATCH
  // =========================================================

  const selectedMatch = matches.find(
    (match) =>
      String(match.id) === String(selectedMatchId)
  );

  // =========================================================
  // SELECTED PLAYER
  // =========================================================

  const selectedPlayer = players.find(
    (player) =>
      String(player.id) === String(playerId)
  );

  // =========================================================
  // UI
  // =========================================================

  return (
    <div className="app">

      {/* =====================================================
          NAVBAR
      ====================================================== */}

      <header className="navbar">

        <div className="logo">

          <span className="logo-icon">
            ⚡
          </span>

          <span>
            Sport<span>Verse</span>
          </span>

        </div>

        <div className="nav-actions">

          <span>
            🛠️ Scorer Panel
          </span>

        </div>

      </header>


      {/* =====================================================
          PAGE
      ====================================================== */}

      <main className="page">

        {/* PAGE HEADER */}

        <section className="page-heading">

          <p className="eyebrow">
            SPORTVERSE ADMIN
          </p>

          <h1>
            Live Scorer Panel
          </h1>

          <p>
            Control the live match score and publish
            live match events.
          </p>

        </section>


        {/* =================================================
            MATCH SELECT
        ================================================== */}

        <section className="section">

          <div className="section-header">

            <h2>
              🏏 Select Match
            </h2>

          </div>

          <select
            value={selectedMatchId}
            onChange={(event) => {
              setSelectedMatchId(event.target.value);
              setMessage("");
              setError("");
            }}
          >

            <option value="">
              Select Match
            </option>

            {matches.map((match) => (

              <option
                key={match.id}
                value={match.id}
              >

                {match.team1?.name || "Team 1"}
                {" VS "}
                {match.team2?.name || "Team 2"}

              </option>

            ))}

          </select>


          {/* MATCH INFORMATION */}

          {selectedMatch && (

            <div className="loading-card">

              🏆{" "}
              {selectedMatch.tournament?.name ||
                "Tournament"}

              {" • "}

              📍{" "}
              {selectedMatch.venue?.name ||
                "Venue"}

            </div>

          )}

        </section>


        {/* =================================================
            CURRENT SCORE
        ================================================== */}

        <section className="section">

          <div className="section-header">

            <h2>
              📊 Current Score
            </h2>

          </div>


          {score ? (

            <div className="team-grid">

              {/* TEAM 1 */}

              <div className="team-card">

                <div className="team-info">

                  <h3>
                    {selectedMatch?.team1?.name ||
                      "Team 1"}
                  </h3>

                  <h1>
                    {score.team1Runs}/
                    {score.team1Wickets}
                  </h1>

                  <p>
                    {score.team1Overs} Overs
                  </p>

                </div>

              </div>


              {/* TEAM 2 */}

              <div className="team-card">

                <div className="team-info">

                  <h3>
                    {selectedMatch?.team2?.name ||
                      "Team 2"}
                  </h3>

                  <h1>
                    {score.team2Runs}/
                    {score.team2Wickets}
                  </h1>

                  <p>
                    {score.team2Overs} Overs
                  </p>

                </div>

              </div>

            </div>

          ) : (

            <div className="loading-card">
              No score available.
            </div>

          )}

        </section>


        {/* =================================================
            QUICK SCORING
        ================================================== */}

        <section className="section">

          <div className="section-header">

            <h2>
              ⚡ Quick Scoring
            </h2>

          </div>


          <div className="team-grid">

            {/* DOT BALL */}

            <button
              className="watch-btn"
              disabled={processing}
              onClick={() =>
                updateScore(0, 0, "DOT")
              }
            >
              ⚪ DOT BALL
            </button>


            {/* +1 */}

            <button
              className="watch-btn"
              disabled={processing}
              onClick={() =>
                updateScore(1, 0, "RUN")
              }
            >
              🟢 +1 RUN
            </button>


            {/* +2 */}

            <button
              className="watch-btn"
              disabled={processing}
              onClick={() =>
                updateScore(2, 0, "RUN")
              }
            >
              🟢 +2 RUNS
            </button>


            {/* +3 */}

            <button
              className="watch-btn"
              disabled={processing}
              onClick={() =>
                updateScore(3, 0, "RUN")
              }
            >
              🟢 +3 RUNS
            </button>


            {/* FOUR */}

            <button
              className="watch-btn"
              disabled={processing}
              onClick={() =>
                updateScore(4, 0, "FOUR")
              }
            >
              🔥 FOUR
            </button>


            {/* SIX */}

            <button
              className="watch-btn"
              disabled={processing}
              onClick={() =>
                updateScore(6, 0, "SIX")
              }
            >
              💥 SIX
            </button>


            {/* WICKET */}

            <button
              className="watch-btn"
              disabled={processing}
              onClick={() =>
                updateScore(0, 1, "WICKET")
              }
            >
              🔴 WICKET
            </button>

          </div>

        </section>


        {/* =================================================
            PLAYER
        ================================================== */}

        <section className="section">

          <div className="section-header">

            <h2>
              👤 Player
            </h2>

          </div>

          <select
            value={playerId}
            onChange={(event) =>
              setPlayerId(event.target.value)
            }
          >

            <option value="">
              No Player Selected
            </option>

            {players.map((player) => (

              <option
                key={player.id}
                value={player.id}
              >

                {player.name}
                {" — "}
                {player.role}

              </option>

            ))}

          </select>


          {/* SELECTED PLAYER */}

          {selectedPlayer && (

            <div className="loading-card">

              👤 Player:
              {" "}
              <strong>
                {selectedPlayer.name}
              </strong>

              {" • "}

              {selectedPlayer.role}

            </div>

          )}

        </section>


        {/* =================================================
            EVENT DESCRIPTION
        ================================================== */}

        <section className="section">

          <div className="section-header">

            <h2>
              ⚡ Event Description
            </h2>

          </div>

          <input
            type="text"
            placeholder="Example: Virat Kohli hits a boundary"
            value={description}
            onChange={(event) =>
              setDescription(event.target.value)
            }
          />

          <p>
            Optional. If empty, SportVerse will
            automatically generate the event description.
          </p>

        </section>


        {/* =================================================
            PROCESSING
        ================================================== */}

        {processing && (

          <div className="loading-card">
            🔄 Updating score...
          </div>

        )}


        {/* =================================================
            SUCCESS MESSAGE
        ================================================== */}

        {message && (

          <div className="loading-card">

            {message}

          </div>

        )}


        {/* =================================================
            ERROR MESSAGE
        ================================================== */}

        {error && (

          <div className="loading-card">

            ❌ {error}

          </div>

        )}

      </main>

    </div>
  );
}

export default ScorerPanel;
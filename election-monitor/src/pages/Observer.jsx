// src/pages/Observer.jsx
import React, { useState } from "react";

function ObserverPage({
  addIncident,
  addTurnoutUpdate,
  turnoutUpdates,
  totalRegistered,
}) {
  const [turnoutForm, setTurnoutForm] = useState({
    boothId: "",
    observer: "",
    count: "",
  });

  const [incidentForm, setIncidentForm] = useState({
    boothId: "",
    type: "EVM Issue",
    details: "",
  });

  const [lastUpdate, setLastUpdate] = useState(null); // { boothId, observer, count, time }

  // ---------- FORM HANDLERS ----------

  const handleTurnoutChange = (e) => {
    const { name, value } = e.target;

    // Booth ID: only numbers
    if (name === "boothId") {
      if (/^\d*$/.test(value)) {
        setTurnoutForm((prev) => ({ ...prev, boothId: value }));
      }
      return;
    }

    // Observer name: only letters and spaces
    if (name === "observer") {
      if (/^[a-zA-Z\s]*$/.test(value)) {
        setTurnoutForm((prev) => ({ ...prev, observer: value }));
      }
      return;
    }

    // Count: only numbers
    if (name === "count") {
      if (/^\d*$/.test(value)) {
        setTurnoutForm((prev) => ({ ...prev, count: value }));
      }
      return;
    }

    setTurnoutForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleIncidentChange = (e) => {
    const { name, value } = e.target;

    // Booth ID in incident: only numbers
    if (name === "boothId") {
      if (/^\d*$/.test(value)) {
        setIncidentForm((prev) => ({ ...prev, boothId: value }));
      }
      return;
    }

    setIncidentForm((prev) => ({ ...prev, [name]: value }));
  };

  const submitTurnout = (e) => {
    e.preventDefault();
    const { boothId, observer, count } = turnoutForm;

    if (!boothId || !observer || !count) {
      alert("Fill Booth ID, Observer Name and Voters since last update");
      return;
    }

    const countNum = Number(count);
    if (isNaN(countNum) || countNum <= 0) {
      alert("Voters since last update must be a positive number");
      return;
    }

    // 🔹 include time inside the update object
    const update = {
      boothId,
      observer,
      count: countNum,
      time: new Date().toLocaleTimeString(),
    };

    // this goes to App.js state → Analyst page sees it in real time
    addTurnoutUpdate(update);

    // store last update for the message and pie/bar logic
    setLastUpdate(update);

    // clear form
    setTurnoutForm({ boothId: "", observer: "", count: "" });
  };

  const submitIncident = (e) => {
    e.preventDefault();
    const { boothId, type, details } = incidentForm;

    if (!boothId || !details) {
      alert("Fill Booth ID and incident details");
      return;
    }

    addIncident({ boothId, type, details });
    setIncidentForm({
      boothId: "",
      type: "EVM Issue",
      details: "",
    });
  };

  // ---------- LIVE STATS FOR CHARTS ----------

  const totalVoted = turnoutUpdates.reduce(
    (sum, u) => sum + Number(u.count || 0),
    0
  );

  const votedThisUpdate = lastUpdate ? Number(lastUpdate.count) : 0;
  const alreadyVoted = Math.max(totalVoted - votedThisUpdate, 0);
  const yetToVote = Math.max(totalRegistered - totalVoted, 0);

  // PIE values
  const sumForPie = alreadyVoted + votedThisUpdate + yetToVote || 1;
  const radius = 45;
  const circumference = 2 * Math.PI * radius;

  const lenAlready = (alreadyVoted / sumForPie) * circumference;
  const lenThis = (votedThisUpdate / sumForPie) * circumference;
  const lenYet = (yetToVote / sumForPie) * circumference;

  // BARS
  const maxBarValue = Math.max(
    alreadyVoted,
    votedThisUpdate,
    yetToVote,
    1
  );

  return (
    <section className="section active">
      <h2>Observer Page – Field Reporting</h2>
      <p>
        Observers send live updates about voter turnout and incidents. The pie
        chart and bar graph show how many people already voted, voted in this
        update, and are yet to vote.
      </p>

      {/* ---- TURNOUT FORM ---- */}
      <h3>Voter Turnout Update</h3>
      <form onSubmit={submitTurnout}>
        <input
          name="boothId"
          placeholder="Booth ID (numbers only)"
          value={turnoutForm.boothId}
          onChange={handleTurnoutChange}
        />
        <input
          name="observer"
          placeholder="Observer Name (letters only)"
          value={turnoutForm.observer}
          onChange={handleTurnoutChange}
        />
        <input
          name="count"
          type="text"
          placeholder="Voters since last update"
          value={turnoutForm.count}
          onChange={handleTurnoutChange}
        />
        <button className="action" type="submit">
          Submit Turnout
        </button>
      </form>

      {lastUpdate && (
        <p className="note">
          Last turnout update: Booth <b>{lastUpdate.boothId}</b> –{" "}
          <b>{lastUpdate.count}</b> voters reported by{" "}
          <b>{lastUpdate.observer}</b> at {lastUpdate.time}
        </p>
      )}

      {/* ---- REAL-TIME CHARTS ---- */}
      <h3>Real-time Voting Status</h3>

      <div className="chart-row">
        {/* PIE CHART */}
        <div className="chart-card">
          <h4>Pie Chart</h4>
          <svg width="220" height="220" viewBox="0 0 120 120">
            {/* background ring */}
            <circle
              r={radius}
              cx="60"
              cy="60"
              fill="none"
              stroke="#e0e0e0"
              strokeWidth="10"
            />
            {/* Already voted */}
            <circle
              r={radius}
              cx="60"
              cy="60"
              fill="none"
              stroke="#1e88e5"
              strokeWidth="10"
              strokeDasharray={`${lenAlready} ${
                circumference - lenAlready
              }`}
              strokeDashoffset="0"
              style={{
                transform: "rotate(-90deg)",
                transformOrigin: "50% 50%",
              }}
            />
            {/* Voted this update */}
            <circle
              r={radius}
              cx="60"
              cy="60"
              fill="none"
              stroke="#43a047"
              strokeWidth="10"
              strokeDasharray={`${lenThis} ${
                circumference - lenThis
              }`}
              strokeDashoffset={-lenAlready}
              style={{
                transform: "rotate(-90deg)",
                transformOrigin: "50% 50%",
              }}
            />
            {/* Yet to vote */}
            <circle
              r={radius}
              cx="60"
              cy="60"
              fill="none"
              stroke="#f4511e"
              strokeWidth="10"
              strokeDasharray={`${lenYet} ${
                circumference - lenYet
              }`}
              strokeDashoffset={-(lenAlready + lenThis)}
              style={{
                transform: "rotate(-90deg)",
                transformOrigin: "50% 50%",
              }}
            />
          </svg>

          <div className="chart-legend">
            <span>
              <span
                className="legend-dot"
                style={{ background: "#1e88e5" }}
              />{" "}
              Already voted: {alreadyVoted}
            </span>
            <span>
              <span
                className="legend-dot"
                style={{ background: "#43a047" }}
              />{" "}
              This update: {votedThisUpdate}
            </span>
            <span>
              <span
                className="legend-dot"
                style={{ background: "#f4511e" }}
              />{" "}
              Yet to vote: {yetToVote}
            </span>
          </div>
        </div>

        {/* BAR GRAPH */}
        <div className="chart-card">
          <h4>Bar Graph</h4>
          <div className="bar-chart">
            <div className="bar-item">
              <div
                className="bar-fill"
                style={{
                  height: `${(alreadyVoted / maxBarValue) * 100}%`,
                  background: "#1e88e5",
                }}
              />
              <div className="bar-label">Already</div>
              <div className="bar-value">{alreadyVoted}</div>
            </div>
            <div className="bar-item">
              <div
                className="bar-fill"
                style={{
                  height: `${(votedThisUpdate / maxBarValue) * 100}%`,
                  background: "#43a047",
                }}
              />
              <div className="bar-label">This Update</div>
              <div className="bar-value">{votedThisUpdate}</div>
            </div>
            <div className="bar-item">
              <div
                className="bar-fill"
                style={{
                  height: `${(yetToVote / maxBarValue) * 100}%`,
                  background: "#f4511e",
                }}
              />
              <div className="bar-label">Yet To Vote</div>
              <div className="bar-value">{yetToVote}</div>
            </div>
          </div>
        </div>
      </div>

      {/* ---- INCIDENT FORM ---- */}
      <h3>Incident Reporting</h3>
      <form onSubmit={submitIncident}>
        <input
          name="boothId"
          placeholder="Booth ID (numbers only)"
          value={incidentForm.boothId}
          onChange={handleIncidentChange}
        />
        <select
          name="type"
          value={incidentForm.type}
          onChange={handleIncidentChange}
        >
          <option value="EVM Issue">EVM Issue</option>
          <option value="Violence">Violence</option>
          <option value="Malpractice">Malpractice</option>
          <option value="Other">Other</option>
        </select>
        <textarea
          name="details"
          placeholder="Incident details"
          value={incidentForm.details}
          onChange={handleIncidentChange}
        />
        <button className="action" type="submit">
          Report Incident
        </button>
      </form>
    </section>
  );
}

export default ObserverPage;

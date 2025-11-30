// src/ElectionMonitor.js
import React, { useState } from "react";

function ElectionMonitor() {
  const [activeTab, setActiveTab] = useState("booths");

  // booths: id, location, status
  const [boothForm, setBoothForm] = useState({ id: "", location: "", status: "Open" });
  const [booths, setBooths] = useState([]);

  // incidents: boothId, type, details
  const [incidentForm, setIncidentForm] = useState({
    boothId: "",
    type: "EVM Issue",
    details: "",
  });
  const [incidents, setIncidents] = useState([]);

  // votes per party
  const [votes, setVotes] = useState({ BJP: 0, INC: 0, TDP: 0, Others: 0 });

  const [voteForm, setVoteForm] = useState({ boothId: "", party: "BJP", count: 0 });

  // --- handlers ---

  const handleBoothChange = (e) => {
    const { name, value } = e.target;
    setBoothForm((prev) => ({ ...prev, [name]: value }));
  };

  const addBooth = (e) => {
    e.preventDefault();
    if (!boothForm.id || !boothForm.location) {
      alert("Please enter booth ID and location");
      return;
    }
    setBooths((prev) => [...prev, boothForm]);
    setBoothForm({ id: "", location: "", status: "Open" });
  };

  const updateBoothStatus = (index, status) => {
    setBooths((prev) =>
      prev.map((b, i) => (i === index ? { ...b, status } : b))
    );
  };

  const handleIncidentChange = (e) => {
    const { name, value } = e.target;
    setIncidentForm((prev) => ({ ...prev, [name]: value }));
  };

  const addIncident = (e) => {
    e.preventDefault();
    if (!incidentForm.boothId || !incidentForm.details) {
      alert("Please enter booth ID and details");
      return;
    }
    setIncidents((prev) => [...prev, incidentForm]);
    setIncidentForm({ boothId: "", type: "EVM Issue", details: "" });
  };

  const resolveIncident = (index) => {
    setIncidents((prev) => prev.filter((_, i) => i !== index));
  };

  const handleVoteChange = (e) => {
    const { name, value } = e.target;
    setVoteForm((prev) => ({ ...prev, [name]: value }));
  };

  const addVotes = (e) => {
    e.preventDefault();
    const count = Number(voteForm.count);
    if (!voteForm.boothId || !count || count <= 0) {
      alert("Enter booth ID and a valid vote count");
      return;
    }

    setVotes((prev) => ({
      ...prev,
      [voteForm.party]: prev[voteForm.party] + count,
    }));

    setVoteForm({ boothId: "", party: "BJP", count: 0 });
  };

  // summary data
  const totalBooths = booths.length;
  const openBooths = booths.filter((b) => b.status === "Open").length;
  const closedBooths = booths.filter((b) => b.status === "Closed").length;
  const totalIncidents = incidents.length;
  const totalVotes =
    votes.BJP + votes.INC + votes.TDP + votes.Others;

  return (
    <div>
      {/* Header */}
      <header className="ems-header">
        <h1>Election Monitoring System</h1>
        <p>Real-time monitoring of booths, incidents and votes</p>
      </header>

      {/* Nav Tabs */}
      <nav className="ems-nav">
        <button
          className={`tab ${activeTab === "booths" ? "active" : ""}`}
          onClick={() => setActiveTab("booths")}
        >
          Booths
        </button>
        <button
          className={`tab ${activeTab === "votes" ? "active" : ""}`}
          onClick={() => setActiveTab("votes")}
        >
          Votes
        </button>
        <button
          className={`tab ${activeTab === "dashboard" ? "active" : ""}`}
          onClick={() => setActiveTab("dashboard")}
        >
          Dashboard
        </button>
      </nav>

      <div className="container">
        {/* Booths Section */}
        <section
          className={`section ${activeTab === "booths" ? "active" : ""}`}
        >
          <h2>Booth Management</h2>

          <form onSubmit={addBooth}>
            <input
              name="id"
              placeholder="Booth ID"
              value={boothForm.id}
              onChange={handleBoothChange}
            />
            <input
              name="location"
              placeholder="Location"
              value={boothForm.location}
              onChange={handleBoothChange}
            />
            <select
              name="status"
              value={boothForm.status}
              onChange={handleBoothChange}
            >
              <option value="Open">Open</option>
              <option value="Closed">Closed</option>
              <option value="Issue">Issue</option>
            </select>
            <button className="action" type="submit">
              + Add Booth
            </button>
          </form>

          <div className="list">
            <h3>Booths:</h3>
            <ul>
              {booths.map((b, index) => (
                <li key={index}>
                  <b>{b.id}</b> – {b.location} – Status:{" "}
                  <b>{b.status}</b>{" "}
                  <button onClick={() => updateBoothStatus(index, "Open")}>
                    Open
                  </button>
                  <button onClick={() => updateBoothStatus(index, "Closed")}>
                    Close
                  </button>
                  <button onClick={() => updateBoothStatus(index, "Issue")}>
                    Mark Issue
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Votes Section */}
        <section
          className={`section ${activeTab === "votes" ? "active" : ""}`}
        >
          <h2>Vote Recording</h2>

          <form onSubmit={addVotes}>
            <input
              name="boothId"
              placeholder="Booth ID"
              value={voteForm.boothId}
              onChange={handleVoteChange}
            />
            <select
              name="party"
              value={voteForm.party}
              onChange={handleVoteChange}
            >
              <option value="BJP">BJP</option>
              <option value="INC">INC</option>
              <option value="TDP">TDP</option>
              <option value="Others">Others</option>
            </select>
            <input
              name="count"
              type="number"
              min="1"
              placeholder="Number of votes"
              value={voteForm.count}
              onChange={handleVoteChange}
            />
            <button className="action" type="submit">
              + Add Votes
            </button>
          </form>

          <div className="list">
            <h3>Votes Summary:</h3>
            <ul>
              <li>BJP: {votes.BJP}</li>
              <li>INC: {votes.INC}</li>
              <li>TDP: {votes.TDP}</li>
              <li>Others: {votes.Others}</li>
            </ul>
          </div>

          <h3>Incident Reporting</h3>
          <form onSubmit={addIncident}>
            <input
              name="boothId"
              placeholder="Booth ID"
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
              + Report Incident
            </button>
          </form>

          <div className="list">
            <h3>Reported Incidents:</h3>
            <ul>
              {incidents.map((inc, index) => (
                <li key={index}>
                  Booth <b>{inc.boothId}</b> – {inc.type} – {inc.details}{" "}
                  <button onClick={() => resolveIncident(index)}>
                    Resolve
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Dashboard Section */}
        <section
          className={`section ${activeTab === "dashboard" ? "active" : ""}`}
        >
          <h2>Overall Dashboard</h2>

          <div className="stats-grid">
            <div className="stat">
              <div className="label">Total Booths</div>
              <div className="value">{totalBooths}</div>
            </div>
            <div className="stat">
              <div className="label">Open Booths</div>
              <div className="value">{openBooths}</div>
            </div>
            <div className="stat">
              <div className="label">Closed Booths</div>
              <div className="value">{closedBooths}</div>
            </div>
            <div className="stat">
              <div className="label">Active Incidents</div>
              <div className="value">{totalIncidents}</div>
            </div>
            <div className="stat">
              <div className="label">Total Votes</div>
              <div className="value">{totalVotes}</div>
            </div>
          </div>

          <p className="note">
            This dashboard gives a quick view of booth status, security
            incidents and vote counts for monitoring the election.
          </p>
        </section>
      </div>
    </div>
  );
}

export default ElectionMonitor;

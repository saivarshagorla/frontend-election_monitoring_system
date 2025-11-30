// src/pages/Analyst.jsx
import React, { useMemo, useState } from "react";

function AnalystPage({
  booths,
  incidents,
  turnoutUpdates,
  totalBooths,
  totalIncidents,
  totalTurnout,
}) {
  const [searchBooth, setSearchBooth] = useState("");

  // ---- Aggregate data per booth ----
  const { boothSummary, lowTurnout, highIncidents } = useMemo(() => {
    const turnoutMap = {};
    const incidentMap = {};

    turnoutUpdates.forEach((u) => {
      const id = u.boothId || "Unknown";
      turnoutMap[id] = (turnoutMap[id] || 0) + Number(u.count || 0);
    });

    incidents.forEach((i) => {
      const id = i.boothId || "Unknown";
      incidentMap[id] = (incidentMap[id] || 0) + 1;
    });

    const summary = Object.keys({ ...turnoutMap, ...incidentMap }).map(
      (id) => ({
        boothId: id,
        turnout: turnoutMap[id] || 0,
        incidents: incidentMap[id] || 0,
      })
    );

    const low = [...summary]
      .sort((a, b) => a.turnout - b.turnout)
      .slice(0, 3);

    const high = [...summary]
      .sort((a, b) => b.incidents - a.incidents)
      .slice(0, 3);

    return { boothSummary: summary, lowTurnout: low, highIncidents: high };
  }, [turnoutUpdates, incidents]);

  // filter by booth id
  const filteredSummary = boothSummary.filter((b) =>
    b.boothId.toLowerCase().includes(searchBooth.toLowerCase())
  );

  // recent 5 turnout updates (latest first)
  const recentTurnout = [...turnoutUpdates]
    .slice(-5)
    .reverse();

  return (
    <section className="section active">
      <h2>Analyst Page – Data Insights</h2>
      <p>
        The analyst page converts raw data from observers into insights. It
        helps identify low-turnout booths and high-incident areas in real time.
      </p>

      {/* Top stats cards */}
      <div className="stats-grid">
        <div className="stat">
          <div className="label">Total Booths</div>
          <div className="value">{totalBooths}</div>
        </div>
        <div className="stat">
          <div className="label">Total Turnout</div>
          <div className="value">{totalTurnout}</div>
        </div>
        <div className="stat">
          <div className="label">Total Incidents</div>
          <div className="value">{totalIncidents}</div>
        </div>
        <div className="stat">
          <div className="label">Booths Reporting</div>
          <div className="value">{boothSummary.length}</div>
        </div>
      </div>

      {/* Search + table */}
      <h3>Booth-wise Turnout & Incidents</h3>
      <input
        type="text"
        placeholder="Search by Booth ID..."
        value={searchBooth}
        onChange={(e) => setSearchBooth(e.target.value)}
      />

      <div className="analyst-table-wrapper">
        <table className="analyst-table">
          <thead>
            <tr>
              <th>Booth ID</th>
              <th>Turnout</th>
              <th>Incidents</th>
              <th>Turnout bar</th>
            </tr>
          </thead>
          <tbody>
            {filteredSummary.length === 0 && (
              <tr>
                <td colSpan="4">No data yet. Wait for observer updates.</td>
              </tr>
            )}
            {filteredSummary.map((b) => {
              const maxTurnout =
                totalTurnout || 1; // avoid divide by zero
              const width = (b.turnout / maxTurnout) * 100;
              return (
                <tr key={b.boothId}>
                  <td>{b.boothId}</td>
                  <td>{b.turnout}</td>
                  <td>{b.incidents}</td>
                  <td>
                    <div className="mini-bar-container">
                      <div
                        className="mini-bar-fill"
                        style={{ width: `${width}%` }}
                      />
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Risk sections */}
      <div className="analyst-flex-row">
        <div className="analyst-card">
          <h3>Low Turnout (Risk booths)</h3>
          {lowTurnout.length === 0 ? (
            <p className="note">No data yet.</p>
          ) : (
            <ul className="analyst-list">
              {lowTurnout.map((b) => (
                <li key={b.boothId}>
                  Booth <b>{b.boothId}</b> – Turnout <b>{b.turnout}</b> –{" "}
                  Incidents {b.incidents}
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="analyst-card">
          <h3>High Incident Booths</h3>
          {highIncidents.length === 0 ? (
            <p className="note">No incidents reported yet.</p>
          ) : (
            <ul className="analyst-list">
              {highIncidents.map((b) => (
                <li key={b.boothId}>
                  Booth <b>{b.boothId}</b> – Incidents <b>{b.incidents}</b> –
                  Turnout {b.turnout}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Recent updates */}
      <h3>Recent Turnout Updates (Real-time)</h3>
      {recentTurnout.length === 0 ? (
        <p className="note">No turnout updates yet.</p>
      ) : (
        <ul className="analyst-list">
          {recentTurnout.map((u, idx) => (
            <li key={idx}>
              Booth <b>{u.boothId}</b> – <b>{u.count}</b> voters reported by{" "}
              <b>{u.observer}</b>{" "}
              {u.time && <>at <b>{u.time}</b></>}
            </li>
          ))}
        </ul>
      )}

      <p className="note">
        Because this dashboard reads directly from the same data that observers
        submit, every new update is reflected here immediately, giving a
        real-time view for analysts.
      </p>
    </section>
  );
}

export default AnalystPage;

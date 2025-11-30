// src/pages/Home.jsx
import React from "react";

function HomePage({
  totalBooths,
  activeObservers,
  totalIncidents,
  totalTurnout,
}) {
  return (
    <section className="section active">
      <h2>Home – Election Overview</h2>
      <p>
        From the Home page, users can see a quick summary of
        election status and navigate to other modules.
      </p>

      <div className="stats-grid">
        <div className="stat">
          <div className="label">Total Polling Booths</div>
          <div className="value">{totalBooths}</div>
        </div>
        <div className="stat">
          <div className="label">Active Observers</div>
          <div className="value">{activeObservers}</div>
        </div>
        <div className="stat">
          <div className="label">Incidents Reported</div>
          <div className="value">{totalIncidents}</div>
        </div>
        <div className="stat">
          <div className="label">Total Voter Turnout</div>
          <div className="value">{totalTurnout}</div>
        </div>
      </div>

      <p className="note">
        This dashboard gives a high-level snapshot of the
        election. Detailed actions happen in the Admin, Observer
        and Analyst pages.
      </p>
    </section>
  );
}

export default HomePage;

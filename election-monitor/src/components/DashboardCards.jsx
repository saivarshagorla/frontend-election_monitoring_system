import React from "react";

const DashboardCards = ({ selectedParty, issues }) => {
  const totalIssues = issues.length;
  const resolvedIssues = issues.filter((i) => i.status === "Resolved").length;
  const turnout = 68.5; // dummy data

  return (
    <div className="dashboard-cards">
      <div className="dash-card india-flag">
        <h3>Voter Turnout</h3>
        <p className="big-text">{turnout}%</p>
        <span>Estimated turnout in the state</span>
      </div>

      <div className="dash-card">
        <h3>Total Issues</h3>
        <p className="big-text">{totalIssues}</p>
        <span>Reported by citizens & observers</span>
      </div>

      <div className="dash-card">
        <h3>Resolved Issues</h3>
        <p className="big-text">{resolvedIssues}</p>
        <span>Handled by election officials</span>
      </div>

      <div className="dash-card">
        <h3>Focused Party</h3>
        {selectedParty ? (
          <>
            <p className="big-text">{selectedParty.shortName}</p>
            <span>{selectedParty.name}</span>
          </>
        ) : (
          <span>No party selected</span>
        )}
      </div>
    </div>
  );
};

export default DashboardCards;

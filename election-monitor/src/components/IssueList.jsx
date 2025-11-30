import React from "react";
import partiesData from "../data/parties";

const IssueList = ({
  issues = [],
  parties = partiesData,
  onStatusChange = () => {},
}) => {
  const getPartyName = (id) =>
    parties.find((p) => p.id === Number(id))?.shortName || "—";

  if (issues.length === 0) {
    return <p>No issues reported yet.</p>;
  }

  return (
    <ul className="issue-list">
      {issues.map((issue) => (
        <li key={issue.id} className="issue-item">
          <div className="issue-main">
            <strong>Booth {issue.booth}</strong> · {issue.issueType} · Party:{" "}
            {getPartyName(issue.partyId)}
          </div>
          <div className="issue-desc">{issue.description}</div>
          <div className="issue-footer">
            <span className={`status-badge status-${issue.status.toLowerCase()}`}>
              {issue.status}
            </span>
            <div className="status-buttons">
              <button onClick={() => onStatusChange(issue.id, "New")}>New</button>
              <button onClick={() => onStatusChange(issue.id, "InReview")}>
                In Review
              </button>
              <button onClick={() => onStatusChange(issue.id, "Resolved")}>
                Resolved
              </button>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
};

export default IssueList;


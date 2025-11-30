import React from "react";

const PartyGrid = ({ parties, selectedPartyId, onSelectParty }) => {
  return (
    <div className="party-grid">
      {parties.map((party) => (
        <button
          key={party.id}
          className={
            "party-card" +
            (party.id === selectedPartyId ? " party-card-selected" : "")
          }
          style={{ background: party.color }}
          onClick={() =>
            onSelectParty(party.id === selectedPartyId ? null : party.id)
          }
        >
          <img
            src={party.symbol}
            alt={party.name}
            className="party-logo"
            onError={(e) => {
              e.target.style.display = "none";
            }}
          />
          <div className="party-name">{party.name}</div>
          <div className="party-short">{party.shortName}</div>
        </button>
      ))}
    </div>
  );
};

export default PartyGrid;

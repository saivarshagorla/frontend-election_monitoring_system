// src/pages/Admin.jsx
import React, { useState } from "react";

function AdminPage({ booths, addBooth, updateBoothStatus }) {
  const [form, setForm] = useState({
    id: "",
    location: "",
    status: "Open",
  });

  // handle Booth ID (numbers only) + other fields
  const handleChange = (e) => {
    const { name, value } = e.target;

    // Booth ID: allow only digits
    if (name === "id") {
      if (/^\d*$/.test(value)) {
        setForm((prev) => ({ ...prev, id: value }));
      }
      return;
    }

    setForm((prev) => ({ ...prev, [name]: value }));
  };

  // Get GPS location and put it into "location" field
  const handleUseGps = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported in this browser.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        const locString = `Lat: ${latitude.toFixed(
          5
        )}, Lng: ${longitude.toFixed(5)}`;
        setForm((prev) => ({ ...prev, location: locString }));
      },
      (error) => {
        console.error(error);
        alert("Unable to fetch location. Please allow location access.");
      }
    );
  };

  const handleAddBooth = (e) => {
    e.preventDefault();
    if (!form.id || !form.location) {
      alert("Enter booth ID (numbers only) and location");
      return;
    }
    addBooth(form);
    setForm({ id: "", location: "", status: "Open" });
  };

  return (
    <section className="section active">
      <h2>Admin Page – Control Center</h2>
      <p>
        The admin monitors the whole election setup. They can track which booths
        are active and manage basic details.
      </p>

      <form onSubmit={handleAddBooth}>
        <input
          name="id"
          type="text"            // kept text, but restricted to digits in handleChange
          placeholder="Booth ID (numbers only)"
          value={form.id}
          onChange={handleChange}
        />

        <div style={{ display: "flex", gap: "8px", marginTop: "8px" }}>
          <input
            name="location"
            placeholder="Location (or use GPS)"
            value={form.location}
            onChange={handleChange}
            style={{ flex: 1 }}
          />
          <button
            type="button"
            className="gps-btn"
            onClick={handleUseGps}
          >
            Use GPS
          </button>
        </div>

        <select
          name="status"
          value={form.status}
          onChange={handleChange}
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
        <h3>Booths Managed by Admin:</h3>
        <ul>
          {booths.map((b, index) => (
            <li key={index}>
              <b>{b.id}</b> – {b.location} – Status:{" "}
              <b>{b.status}</b>{" "}
              <button
                onClick={() => updateBoothStatus(index, "Open")}
              >
                Open
              </button>
              <button
                onClick={() => updateBoothStatus(index, "Closed")}
              >
                Close
              </button>
              <button
                onClick={() => updateBoothStatus(index, "Issue")}
              >
                Mark Issue
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default AdminPage;

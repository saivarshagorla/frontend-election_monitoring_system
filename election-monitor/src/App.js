// src/App.js
import React, { useEffect, useState } from "react";
import Login from "./Login";
import HomePage from "./pages/Home";
import AdminPage from "./pages/Admin";
import ObserverPage from "./pages/Observer";
import AnalystPage from "./pages/Analyst";
import "./App.css";

function App() {
  const [currentUser, setCurrentUser] = useState(null); // {username, role}
  const [activePage, setActivePage] = useState("home");

  // --- Election data (shared between pages) ---
  const [booths, setBooths] = useState([]); // {id, location, status}
  const [incidents, setIncidents] = useState([]); // {boothId, type, details}
  const [turnoutUpdates, setTurnoutUpdates] = useState([]); // {boothId, observer, count}

  // restore login from localStorage
  useEffect(() => {
    const savedUser = localStorage.getItem("emsUser");
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
    }
  }, []);

  // ---------- AUTHENTICATION ----------
  const USERS = {
    admin: {
      password: "admin123",
      securityKey: "ADMIN-EMS-KEY",
      role: "admin",
    },
    observer1: {
      password: "obs123",
      securityKey: "OBSERVER-EMS-KEY",
      role: "observer",
    },
    analyst1: {
      password: "ana123",
      securityKey: "ANALYST-EMS-KEY",
      role: "analyst",
    },
  };

  const handleLogin = (username, password, securityKey) => {
    const user = USERS[username];

    if (!user) {
      alert("User not found");
      return;
    }
    if (user.password !== password || user.securityKey !== securityKey) {
      alert("Invalid password or security key");
      return;
    }

    const loggedInUser = { username, role: user.role };
    setCurrentUser(loggedInUser);
    localStorage.setItem("emsUser", JSON.stringify(loggedInUser));
    setActivePage("home");
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setActivePage("home");
    localStorage.removeItem("emsUser");
  };

  // ---------- SHARED HELPERS ----------
  const addBooth = (booth) => {
    setBooths((prev) => [...prev, booth]);
  };

  const updateBoothStatus = (index, status) => {
    setBooths((prev) =>
      prev.map((b, i) => (i === index ? { ...b, status } : b))
    );
  };

  const addIncident = (incident) => {
    setIncidents((prev) => [...prev, incident]);
  };

  const addTurnoutUpdate = (update) => {
    setTurnoutUpdates((prev) => [...prev, update]);
  };

  // summary data
  const totalBooths = booths.length;
  const totalIncidents = incidents.length;
  const totalTurnout = turnoutUpdates.reduce(
    (sum, u) => sum + Number(u.count || 0),
    0
  );
  const activeObservers = new Set(
    turnoutUpdates.map((u) => u.observer)
  ).size;

  // ---------- NAV ITEMS BASED ON ROLE ----------
  const getNavItems = () => {
    if (!currentUser) return [];
    if (currentUser.role === "admin") {
      return ["home", "admin", "observer", "analyst"];
    } else if (currentUser.role === "observer") {
      return ["home", "observer"];
    } else if (currentUser.role === "analyst") {
      return ["home", "analyst"];
    }
    return ["home"];
  };

  const isAuthenticated = !!currentUser;

  // ---------- WHICH PAGE TO SHOW ----------
  const renderPage = () => {
    if (!isAuthenticated) {
      return <Login onLogin={handleLogin} demoUsers={USERS} />;
    }

    switch (activePage) {
      case "admin":
        return (
          <AdminPage
            booths={booths}
            addBooth={addBooth}
            updateBoothStatus={updateBoothStatus}
          />
        );
      case "observer":
        return (
          <ObserverPage
            addIncident={addIncident}
            addTurnoutUpdate={addTurnoutUpdate}
            turnoutUpdates={turnoutUpdates}
            totalRegistered={1000} // change 1000 to actual total voters if you want
          />
        );
      case "analyst":
        return (
          <AnalystPage
            booths={booths}
            incidents={incidents}
            turnoutUpdates={turnoutUpdates}
            totalBooths={totalBooths}
            totalIncidents={totalIncidents}
            totalTurnout={totalTurnout}
          />
        );
      case "home":
      default:
        return (
          <HomePage
            totalBooths={totalBooths}
            activeObservers={activeObservers}
            totalIncidents={totalIncidents}
            totalTurnout={totalTurnout}
          />
        );
    }
  };

  return (
    <div className="ems-body">
      {/* Header */}
      <header className="ems-header">
        <h1>Election Monitoring System</h1>
        <p>
          Collecting data from observers, secured by admin, and analysed in real
          time by analysts.
        </p>
      </header>

      {/* Top bar for logged-in users */}
      {isAuthenticated && (
        <div className="top-bar">
          <span>
            Logged in as <b>{currentUser.username}</b> ({currentUser.role})
          </span>
          <div className="nav-tabs">
            {getNavItems().map((item) => (
              <button
                key={item}
                className={
                  "nav-btn" + (activePage === item ? " active" : "")
                }
                onClick={() => setActivePage(item)}
              >
                {item === "home"
                  ? "Home"
                  : item.charAt(0).toUpperCase() + item.slice(1) + " Page"}
              </button>
            ))}
          </div>
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      )}

      {/* Main content */}
      <main className="main-content">{renderPage()}</main>
    </div>
  );
}

export default App;

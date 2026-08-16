import { useState } from "react";
import { Routes, Route, Navigate, useNavigate } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import StatCard from "./components/StatCard";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Patients from "./pages/Patients";
import Doctors from "./pages/Doctors";
import Appointments from "./pages/Appointments";
import Departments from "./pages/Departments";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";

import "./App.css";

function App() {
  const [user, setUser] = useState(null);

  // Login screen
  if (!user) {
    return <Login onLogin={setUser} />;
  }

  return (
    <div className="app">

      <Sidebar onLogout={() => setUser(null)} />

      <main className="main-content">

        <Navbar user={user} />

        <Routes>

          {/* Dashboard */}
          <Route
            path="/"
            element={
              <div className="dashboard-content">

                <h1>Good Morning, {user.name} 👋</h1>

                <p className="dashboard-subtitle">
                  Here's what's happening in your hospital today.
                </p>

                <div className="stats-grid">

                  <StatCard
                    title="Total Patients"
                    value="1,248"
                    change="+12.5% from last month"
                    icon="👥"
                    color="blue"
                  />

                  <StatCard
                    title="Total Doctors"
                    value="86"
                    change="+4 new this month"
                    icon="👨‍⚕️"
                    color="green"
                  />

                  <StatCard
                    title="Appointments"
                    value="324"
                    change="+8.2% from last month"
                    icon="📅"
                    color="purple"
                  />

                  <StatCard
                    title="Departments"
                    value="12"
                    change="2 new departments"
                    icon="🏥"
                    color="orange"
                  />

                </div>

                <Dashboard />

              </div>
            }
          />

          {/* Other pages */}

          <Route path="/patients" element={<PageWithSidebar><Patients /></PageWithSidebar>} />

          <Route path="/doctors" element={<PageWithSidebar><Doctors /></PageWithSidebar>} />

          <Route path="/appointments" element={<PageWithSidebar><Appointments /></PageWithSidebar>} />

          <Route path="/departments" element={<PageWithSidebar><Departments /></PageWithSidebar>} />

          <Route path="/reports" element={<PageWithSidebar><Reports /></PageWithSidebar>} />

          <Route path="/settings" element={<PageWithSidebar><Settings /></PageWithSidebar>} />

          {/* Unknown route */}
          <Route path="*" element={<Navigate to="/" />} />

        </Routes>

      </main>

    </div>
  );
}


/* Wrapper for normal pages */

function PageWithSidebar({ children }) {
  return (
    <div className="page-content">
      {children}
    </div>
  );
}

export default App;
import {
  LayoutDashboard,
  Users,
  UserRound,
  CalendarDays,
  Building2,
  BarChart3,
  Settings,
  LogOut,
  HeartPulse
} from "lucide-react";

import { NavLink } from "react-router-dom";

function Sidebar({ onLogout })  {
  return (
    <aside className="sidebar">

      <div className="logo">
        <HeartPulse size={28} />
        <span>MedCare</span>
      </div>

      <nav className="sidebar-menu">

        <p className="menu-title">MAIN MENU</p>

        <NavLink to="/" className="menu-item">
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </NavLink>

        <NavLink to="/patients" className="menu-item">
          <Users size={20} />
          <span>Patients</span>
        </NavLink>

        <NavLink to="/doctors" className="menu-item">
          <UserRound size={20} />
          <span>Doctors</span>
        </NavLink>

        <NavLink to="/appointments" className="menu-item">
          <CalendarDays size={20} />
          <span>Appointments</span>
        </NavLink>

        <NavLink to="/departments" className="menu-item">
          <Building2 size={20} />
          <span>Departments</span>
        </NavLink>

        <NavLink to="/reports" className="menu-item">
          <BarChart3 size={20} />
          <span>Reports</span>
        </NavLink>

        <p className="menu-title">SYSTEM</p>

        <NavLink to="/settings" className="menu-item">
          <Settings size={20} />
          <span>Settings</span>
        </NavLink>

      </nav>

      <div className="logout">
  <button className="menu-item logout-button" onClick={onLogout}>
    <LogOut size={20} />
    <span>Logout</span>
  </button>
</div>

    </aside>
  );
}

export default Sidebar;
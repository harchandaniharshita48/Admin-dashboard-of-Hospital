import {
  Search,
  Bell,
  ChevronDown,
} from "lucide-react";

function Navbar({ user }) {
  return (
    <header className="navbar">

      <div className="search-box">
        <Search size={18} />

        <input
          type="text"
          placeholder="Search patients, doctors..."
        />
      </div>

      <div className="navbar-right">

        <button className="notification">
          <Bell size={20} />
          <span className="notification-dot"></span>
        </button>

        <div className="admin-profile">

          <div className="admin-avatar">
            {user?.name?.charAt(0).toUpperCase()}
          </div>

          <div className="admin-info">

            <span className="admin-name">
              {user?.name}
            </span>

            <span className="admin-role">
              {user?.role}
            </span>

          </div>

          

          <ChevronDown size={16} />

        </div>

      </div>

    </header>
  );
}

export default Navbar;
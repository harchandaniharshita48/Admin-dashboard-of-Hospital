import {
  Search,
  Plus,
  MoreVertical,
  UserRound,
} from "lucide-react";

const doctors = [
  {
    id: 1,
    name: "Dr. Sarah Wilson",
    specialization: "Cardiologist",
    department: "Cardiology",
    experience: "12 years",
    status: "Available",
  },
  {
    id: 2,
    name: "Dr. Michael Brown",
    specialization: "Neurologist",
    department: "Neurology",
    experience: "9 years",
    status: "Available",
  },
  {
    id: 3,
    name: "Dr. Emily Davis",
    specialization: "Pediatrician",
    department: "Pediatrics",
    experience: "7 years",
    status: "On Leave",
  },
  {
    id: 4,
    name: "Dr. James Anderson",
    specialization: "Orthopedic",
    department: "Orthopedics",
    experience: "15 years",
    status: "Available",
  },
  {
    id: 5,
    name: "Dr. Olivia Martinez",
    specialization: "Dermatologist",
    department: "Dermatology",
    experience: "6 years",
    status: "Busy",
  },
];

function Doctors() {
  return (
    <div className="page-content">

      <div className="page-header">
        <div>
          <h1>Doctors</h1>
          <p>Manage hospital doctors and their information.</p>
        </div>

        <button className="primary-button">
          <Plus size={18} />
          Add Doctor
        </button>
      </div>

      {/* Statistics */}

      <div className="mini-stats">

        <div className="mini-stat">
          <UserRound size={22} />
          <div>
            <span>Total Doctors</span>
            <strong>86</strong>
          </div>
        </div>

        <div className="mini-stat">
          <UserRound size={22} />
          <div>
            <span>Available</span>
            <strong>64</strong>
          </div>
        </div>

        <div className="mini-stat">
          <UserRound size={22} />
          <div>
            <span>On Leave</span>
            <strong>8</strong>
          </div>
        </div>

        <div className="mini-stat">
          <UserRound size={22} />
          <div>
            <span>Departments</span>
            <strong>12</strong>
          </div>
        </div>

      </div>

      {/* Search */}

      <div className="table-card">

        <div className="table-toolbar">

          <div className="table-search">
            <Search size={18} />

            <input
              type="text"
              placeholder="Search doctors..."
            />
          </div>

          <select className="filter-select">
            <option>All Departments</option>
            <option>Cardiology</option>
            <option>Neurology</option>
            <option>Pediatrics</option>
            <option>Orthopedics</option>
          </select>

        </div>

        {/* Table */}

        <table className="data-table">

          <thead>
            <tr>
              <th>Doctor</th>
              <th>Specialization</th>
              <th>Department</th>
              <th>Experience</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>

            {doctors.map((doctor) => (

              <tr key={doctor.id}>

                <td>
                  <div className="person-cell">

                    <div className="person-avatar">
                      {doctor.name.charAt(4)}
                    </div>

                    <span>{doctor.name}</span>

                  </div>
                </td>

                <td>{doctor.specialization}</td>

                <td>{doctor.department}</td>

                <td>{doctor.experience}</td>

                <td>
                  <span
                    className={`status-badge ${doctor.status
                      .toLowerCase()
                      .replace(" ", "-")}`}
                  >
                    {doctor.status}
                  </span>
                </td>

                <td>
                  <button className="action-button">
                    <MoreVertical size={18} />
                  </button>
                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default Doctors;
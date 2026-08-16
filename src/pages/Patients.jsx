import {
  Search,
  Plus,
  MoreVertical,
  Users,
} from "lucide-react";

const patients = [
  {
    id: "PT-1001",
    name: "Aarav Sharma",
    age: 32,
    gender: "Male",
    department: "Cardiology",
    doctor: "Dr. Sarah Wilson",
    status: "Admitted",
  },
  {
    id: "PT-1002",
    name: "Ananya Gupta",
    age: 27,
    gender: "Female",
    department: "Neurology",
    doctor: "Dr. Michael Brown",
    status: "Discharged",
  },
  {
    id: "PT-1003",
    name: "Rohan Mehta",
    age: 45,
    gender: "Male",
    department: "Orthopedics",
    doctor: "Dr. James Anderson",
    status: "Admitted",
  },
  {
    id: "PT-1004",
    name: "Priya Verma",
    age: 36,
    gender: "Female",
    department: "Dermatology",
    doctor: "Dr. Olivia Martinez",
    status: "Outpatient",
  },
  {
    id: "PT-1005",
    name: "Kabir Singh",
    age: 18,
    gender: "Male",
    department: "Pediatrics",
    doctor: "Dr. Emily Davis",
    status: "Admitted",
  },
  {
    id: "PT-1006",
    name: "Meera Joshi",
    age: 51,
    gender: "Female",
    department: "Cardiology",
    doctor: "Dr. Sarah Wilson",
    status: "Discharged",
  },
];

function Patients() {
  return (
    <div className="page-content">

      {/* Header */}

      <div className="page-header">

        <div>
          <h1>Patients</h1>
          <p>
            Manage and monitor all hospital patients.
          </p>
        </div>

        <button className="primary-button">
          <Plus size={18} />
          Add Patient
        </button>

      </div>


      {/* Statistics */}

      <div className="mini-stats">

        <div className="mini-stat">
          <Users size={22} />

          <div>
            <span>Total Patients</span>
            <strong>1,248</strong>
          </div>
        </div>


        <div className="mini-stat">
          <Users size={22} />

          <div>
            <span>New Patients</span>
            <strong>124</strong>
          </div>
        </div>


        <div className="mini-stat">
          <Users size={22} />

          <div>
            <span>Admitted</span>
            <strong>186</strong>
          </div>
        </div>


        <div className="mini-stat">
          <Users size={22} />

          <div>
            <span>Discharged</span>
            <strong>92</strong>
          </div>
        </div>

      </div>


      {/* Patient Table */}

      <div className="table-card">

        <div className="table-toolbar">

          <div className="table-search">

            <Search size={18} />

            <input
              type="text"
              placeholder="Search patients..."
            />

          </div>


          <select className="filter-select">

            <option>All Patients</option>
            <option>Admitted</option>
            <option>Discharged</option>
            <option>Outpatient</option>

          </select>

        </div>


        <table className="data-table">

          <thead>

            <tr>
              <th>Patient</th>
              <th>Patient ID</th>
              <th>Age</th>
              <th>Gender</th>
              <th>Department</th>
              <th>Doctor</th>
              <th>Status</th>
              <th>Action</th>
            </tr>

          </thead>


          <tbody>

            {patients.map((patient) => (

              <tr key={patient.id}>

                <td>

                  <div className="person-cell">

                    <div className="person-avatar">
                      {patient.name.charAt(0)}
                    </div>

                    <span>
                      {patient.name}
                    </span>

                  </div>

                </td>


                <td>
                  {patient.id}
                </td>


                <td>
                  {patient.age}
                </td>


                <td>
                  {patient.gender}
                </td>


                <td>
                  {patient.department}
                </td>


                <td>
                  {patient.doctor}
                </td>


                <td>

                  <span
                    className={`status-badge ${
                      patient.status
                        .toLowerCase()
                        .replace(" ", "-")
                    }`}
                  >
                    {patient.status}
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

export default Patients;
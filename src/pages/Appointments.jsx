import {
  Search,
  Plus,
  MoreVertical,
  CalendarDays,
  Clock,
  CheckCircle,
  XCircle,
} from "lucide-react";

const appointments = [
  {
    id: "APT-1001",
    patient: "Aarav Sharma",
    doctor: "Dr. Sarah Wilson",
    department: "Cardiology",
    date: "16 Aug 2026",
    time: "10:00 AM",
    type: "Consultation",
    status: "Confirmed",
  },
  {
    id: "APT-1002",
    patient: "Ananya Gupta",
    doctor: "Dr. Michael Brown",
    department: "Neurology",
    date: "16 Aug 2026",
    time: "10:30 AM",
    type: "Follow-up",
    status: "Confirmed",
  },
  {
    id: "APT-1003",
    patient: "Rohan Mehta",
    doctor: "Dr. James Anderson",
    department: "Orthopedics",
    date: "16 Aug 2026",
    time: "11:15 AM",
    type: "Consultation",
    status: "Pending",
  },
  {
    id: "APT-1004",
    patient: "Priya Verma",
    doctor: "Dr. Olivia Martinez",
    department: "Dermatology",
    date: "16 Aug 2026",
    time: "12:00 PM",
    type: "Check-up",
    status: "Completed",
  },
  {
    id: "APT-1005",
    patient: "Kabir Singh",
    doctor: "Dr. Emily Davis",
    department: "Pediatrics",
    date: "16 Aug 2026",
    time: "02:00 PM",
    type: "Consultation",
    status: "Cancelled",
  },
  {
    id: "APT-1006",
    patient: "Meera Joshi",
    doctor: "Dr. Sarah Wilson",
    department: "Cardiology",
    date: "16 Aug 2026",
    time: "03:30 PM",
    type: "Follow-up",
    status: "Confirmed",
  },
];

function Appointments() {
  return (
    <div className="page-content">

      {/* Header */}

      <div className="page-header">

        <div>
          <h1>Appointments</h1>

          <p>
            Manage and monitor all hospital appointments.
          </p>
        </div>

        <button className="primary-button">
          <Plus size={18} />
          New Appointment
        </button>

      </div>


      {/* Statistics */}

      <div className="mini-stats">

        <div className="mini-stat">
          <CalendarDays size={22} />

          <div>
            <span>Total Appointments</span>
            <strong>324</strong>
          </div>
        </div>


        <div className="mini-stat">
          <Clock size={22} />

          <div>
            <span>Today's Appointments</span>
            <strong>48</strong>
          </div>
        </div>


        <div className="mini-stat">
          <CheckCircle size={22} />

          <div>
            <span>Completed</span>
            <strong>26</strong>
          </div>
        </div>


        <div className="mini-stat">
          <XCircle size={22} />

          <div>
            <span>Cancelled</span>
            <strong>4</strong>
          </div>
        </div>

      </div>


      {/* Appointment Table */}

      <div className="table-card">

        <div className="table-toolbar">

          <div className="table-search">

            <Search size={18} />

            <input
              type="text"
              placeholder="Search appointments..."
            />

          </div>


          <select className="filter-select">

            <option>All Appointments</option>
            <option>Confirmed</option>
            <option>Pending</option>
            <option>Completed</option>
            <option>Cancelled</option>

          </select>

        </div>


        <table className="data-table">

          <thead>

            <tr>
              <th>Appointment ID</th>
              <th>Patient</th>
              <th>Doctor</th>
              <th>Department</th>
              <th>Date</th>
              <th>Time</th>
              <th>Type</th>
              <th>Status</th>
              <th>Action</th>
            </tr>

          </thead>


          <tbody>

            {appointments.map((appointment) => (

              <tr key={appointment.id}>

                <td>
                  {appointment.id}
                </td>


                <td>

                  <div className="person-cell">

                    <div className="person-avatar">
                      {appointment.patient.charAt(0)}
                    </div>

                    <span>
                      {appointment.patient}
                    </span>

                  </div>

                </td>


                <td>
                  {appointment.doctor}
                </td>


                <td>
                  {appointment.department}
                </td>


                <td>
                  {appointment.date}
                </td>


                <td>
                  {appointment.time}
                </td>


                <td>
                  {appointment.type}
                </td>


                <td>

                  <span
                    className={`status-badge ${
                      appointment.status
                        .toLowerCase()
                    }`}
                  >
                    {appointment.status}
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

export default Appointments;
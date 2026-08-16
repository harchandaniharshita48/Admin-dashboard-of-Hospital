import {
  BarChart3,
  Users,
  UserRound,
  CalendarDays,
  Download,
} from "lucide-react";

import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const patientData = [
  { month: "Jan", patients: 820 },
  { month: "Feb", patients: 910 },
  { month: "Mar", patients: 870 },
  { month: "Apr", patients: 1040 },
  { month: "May", patients: 1120 },
  { month: "Jun", patients: 1180 },
  { month: "Jul", patients: 1248 },
];

const appointmentData = [
  { month: "Jan", appointments: 180 },
  { month: "Feb", appointments: 210 },
  { month: "Mar", appointments: 195 },
  { month: "Apr", appointments: 240 },
  { month: "May", appointments: 275 },
  { month: "Jun", appointments: 300 },
  { month: "Jul", appointments: 324 },
];

const departmentData = [
  { department: "Cardiology", patients: 86 },
  { department: "Neurology", patients: 64 },
  { department: "Orthopedics", patients: 72 },
  { department: "Pediatrics", patients: 58 },
  { department: "Dermatology", patients: 42 },
];

function Reports() {
  return (
    <div className="page-content">

      {/* Header */}

      <div className="page-header">

        <div>
          <h1>Reports & Analytics</h1>

          <p>
            Monitor hospital performance and key statistics.
          </p>
        </div>

        <div className="report-actions">

          <select className="filter-select">
            <option>Last 7 Months</option>
            <option>Last 30 Days</option>
            <option>This Year</option>
          </select>

          <button className="primary-button">
            <Download size={17} />
            Export Report
          </button>

        </div>

      </div>


      {/* Summary Cards */}

      <div className="mini-stats">

        <div className="mini-stat">
          <Users size={22} />

          <div>
            <span>Total Patients</span>
            <strong>1,248</strong>
          </div>
        </div>


        <div className="mini-stat">
          <UserRound size={22} />

          <div>
            <span>Total Doctors</span>
            <strong>86</strong>
          </div>
        </div>


        <div className="mini-stat">
          <CalendarDays size={22} />

          <div>
            <span>Appointments</span>
            <strong>324</strong>
          </div>
        </div>


        <div className="mini-stat">
          <BarChart3 size={22} />

          <div>
            <span>Growth Rate</span>
            <strong>12.5%</strong>
          </div>
        </div>

      </div>


      {/* Charts */}

      <div className="reports-grid">

        {/* Patient Growth */}

        <div className="report-card">

          <div className="report-card-header">

            <div>
              <h2>Patient Growth</h2>
              <p>Number of registered patients</p>
            </div>

          </div>

          <div className="chart-container">

            <ResponsiveContainer width="100%" height="100%">

              <LineChart data={patientData}>

                <CartesianGrid strokeDasharray="3 3" />

                <XAxis dataKey="month" />

                <YAxis />

                <Tooltip />

                <Line
                  type="monotone"
                  dataKey="patients"
                  stroke="#2563eb"
                  strokeWidth={3}
                />

              </LineChart>

            </ResponsiveContainer>

          </div>

        </div>


        {/* Appointments */}

        <div className="report-card">

          <div className="report-card-header">

            <div>
              <h2>Appointments</h2>
              <p>Monthly appointment volume</p>
            </div>

          </div>

          <div className="chart-container">

            <ResponsiveContainer width="100%" height="100%">

              <BarChart data={appointmentData}>

                <CartesianGrid strokeDasharray="3 3" />

                <XAxis dataKey="month" />

                <YAxis />

                <Tooltip />

                <Bar
                  dataKey="appointments"
                  fill="#2563eb"
                  radius={[5, 5, 0, 0]}
                />

              </BarChart>

            </ResponsiveContainer>

          </div>

        </div>


        {/* Department Patients */}

        <div className="report-card full-width">

          <div className="report-card-header">

            <div>
              <h2>Patients by Department</h2>
              <p>Current patient distribution</p>
            </div>

          </div>

          <div className="chart-container">

            <ResponsiveContainer width="100%" height="100%">

              <BarChart
                data={departmentData}
                layout="vertical"
              >

                <CartesianGrid strokeDasharray="3 3" />

                <XAxis type="number" />

                <YAxis
                  type="category"
                  dataKey="department"
                  width={100}
                />

                <Tooltip />

                <Bar
                  dataKey="patients"
                  fill="#16a34a"
                  radius={[0, 5, 5, 0]}
                />

              </BarChart>

            </ResponsiveContainer>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Reports;
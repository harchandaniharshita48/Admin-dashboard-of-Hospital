import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";
import Appointments from "../pages/Appointments";

const appointmentData = [
  { month: "Jan", appointments: 180 },
  { month: "Feb", appointments: 220 },
  { month: "Mar", appointments: 195 },
  { month: "Apr", appointments: 260 },
  { month: "May", appointments: 310 },
  { month: "Jun", appointments: 280 },
  { month: "Jul", appointments: 340 }
];

function Dashboard() {
  return (
    <div className="dashboard-page">

      <div className="chart-section">


        <div className="section-header">
          <div>
            <h2>Appointment Statistics</h2>
            <p>Monthly appointment overview</p>
          </div>

          <select>
            <option>Last 7 months</option>
            <option>Last 6 months</option>
            <option>Last 12 months</option>
          </select>
        </div>

        <div className="chart-container">
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={appointmentData}>

              <CartesianGrid strokeDasharray="3 3" />

              <XAxis dataKey="month" />

              <YAxis />

              <Tooltip />

              <Line
                type="monotone"
                dataKey="appointments"
                stroke="#961010"
                strokeWidth={3}
              />

            </LineChart>
          </ResponsiveContainer>

          
        </div>

      </div>
      <Appointments />


    </div>
  );
 
}

export default Dashboard;
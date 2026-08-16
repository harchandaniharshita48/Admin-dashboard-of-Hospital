import {
  HeartPulse,
  Brain,
  Bone,
  Baby,
  Stethoscope,
  Eye,
  Activity,
  Plus,
  Users,
  Bed,
} from "lucide-react";

const departments = [
  {
    name: "Cardiology",
    description: "Heart and cardiovascular care",
    icon: HeartPulse,
    head: "Dr. Sarah Wilson",
    doctors: 12,
    patients: 86,
    beds: 24,
    availableBeds: 8,
  },
  {
    name: "Neurology",
    description: "Brain and nervous system care",
    icon: Brain,
    head: "Dr. Michael Brown",
    doctors: 9,
    patients: 64,
    beds: 18,
    availableBeds: 5,
  },
  {
    name: "Orthopedics",
    description: "Bones, joints and muscles",
    icon: Bone,
    head: "Dr. James Anderson",
    doctors: 10,
    patients: 72,
    beds: 20,
    availableBeds: 6,
  },
  {
    name: "Pediatrics",
    description: "Medical care for children",
    icon: Baby,
    head: "Dr. Emily Davis",
    doctors: 8,
    patients: 58,
    beds: 16,
    availableBeds: 7,
  },
  {
    name: "Dermatology",
    description: "Skin, hair and nail care",
    icon: Stethoscope,
    head: "Dr. Olivia Martinez",
    doctors: 6,
    patients: 42,
    beds: 10,
    availableBeds: 4,
  },
  {
    name: "Ophthalmology",
    description: "Eye and vision care",
    icon: Eye,
    head: "Dr. Daniel Clark",
    doctors: 7,
    patients: 38,
    beds: 8,
    availableBeds: 3,
  },
  {
    name: "Emergency",
    description: "Emergency and critical care",
    icon: Activity,
    head: "Dr. Robert Taylor",
    doctors: 14,
    patients: 96,
    beds: 30,
    availableBeds: 9,
  },
];

function Departments() {
  return (
    <div className="page-content">

      {/* Header */}

      <div className="page-header">

        <div>
          <h1>Departments</h1>

          <p>
            Manage hospital departments and resources.
          </p>
        </div>

        <button className="primary-button">
          <Plus size={18} />
          Add Department
        </button>

      </div>


      {/* Overview */}

      <div className="mini-stats">

        <div className="mini-stat">
          <Activity size={22} />

          <div>
            <span>Total Departments</span>
            <strong>12</strong>
          </div>
        </div>


        <div className="mini-stat">
          <Users size={22} />

          <div>
            <span>Total Doctors</span>
            <strong>86</strong>
          </div>
        </div>


        <div className="mini-stat">
          <Users size={22} />

          <div>
            <span>Patients Today</span>
            <strong>324</strong>
          </div>
        </div>


        <div className="mini-stat">
          <Bed size={22} />

          <div>
            <span>Available Beds</span>
            <strong>42</strong>
          </div>
        </div>

      </div>


      {/* Department Cards */}

      <div className="department-grid">

        {departments.map((department) => {

          const Icon = department.icon;

          return (
            <div
              className="department-card"
              key={department.name}
            >

              <div className="department-card-header">

                <div className="department-icon">
                  <Icon size={25} />
                </div>

                <button className="action-button">
                  •••
                </button>

              </div>


              <h2>
                {department.name}
              </h2>

              <p className="department-description">
                {department.description}
              </p>


              <div className="department-head">

                <span>
                  Department Head
                </span>

                <strong>
                  {department.head}
                </strong>

              </div>


              <div className="department-stats">

                <div>
                  <span>Doctors</span>
                  <strong>
                    {department.doctors}
                  </strong>
                </div>

                <div>
                  <span>Patients</span>
                  <strong>
                    {department.patients}
                  </strong>
                </div>

                <div>
                  <span>Beds</span>
                  <strong>
                    {department.beds}
                  </strong>
                </div>

              </div>


              <div className="bed-info">

                <div className="bed-info-text">
                  <span>Available beds</span>

                  <strong>
                    {department.availableBeds}/{department.beds}
                  </strong>
                </div>

                <div className="bed-progress">

                  <div
                    style={{
                      width: `${
                        (department.availableBeds /
                          department.beds) *
                        100
                      }%`,
                    }}
                  />

                </div>

              </div>


              <button className="department-button">
                View Department
              </button>

            </div>
          );
        })}

      </div>

    </div>
  );
}

export default Departments;
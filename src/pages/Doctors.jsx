import { useState } from "react";
import {
  Search,
  Plus,
  MoreVertical,
  UserRound,
  X,
  Eye,
  Pencil,
  Trash2,
} from "lucide-react";

const initialDoctors = [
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
];

function Doctors() {
  const [doctors, setDoctors] = useState(initialDoctors);
  const [showForm, setShowForm] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
const [departmentFilter, setDepartmentFilter] =
  useState("All Departments");

const filteredDoctors = doctors.filter((doctor) => {
  const matchesSearch =
    doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    doctor.specialization.toLowerCase().includes(searchTerm.toLowerCase());

  const matchesDepartment =
    departmentFilter === "All Departments" ||
    doctor.department === departmentFilter;

  return matchesSearch && matchesDepartment;
});

const handleDelete = (id) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this doctor?"
  );

  if (confirmDelete) {
    setDoctors(doctors.filter((doctor) => doctor.id !== id));
    setOpenMenu(null);
  }
};

  const [newDoctor, setNewDoctor] = useState({
    name: "",
    specialization: "",
    department: "",
    experience: "",
    status: "Available",
  });

  const handleChange = (e) => {
    setNewDoctor({
      ...newDoctor,
      [e.target.name]: e.target.value,
    });
  };

  const handleAddDoctor = (e) => {
    e.preventDefault();

    if (
      !newDoctor.name ||
      !newDoctor.specialization ||
      !newDoctor.department ||
      !newDoctor.experience
    ) {
      alert("Please fill all the fields");
      return;
    }

    const doctor = {
      id: Date.now(),
      name: newDoctor.name.startsWith("Dr.")
        ? newDoctor.name
        : `Dr. ${newDoctor.name}`,
      specialization: newDoctor.specialization,
      department: newDoctor.department,
      experience: `${newDoctor.experience} years`,
      status: newDoctor.status,
    };

    setDoctors([...doctors, doctor]);

    setNewDoctor({
      name: "",
      specialization: "",
      department: "",
      experience: "",
      status: "Available",
    });

    setShowForm(false);
  };

  return (
    <div className="page-content">

      <div className="page-header">
        <div>
          <h1>Doctors</h1>
          <p>Manage hospital doctors and their information.</p>
        </div>

        <button
          className="primary-button"
          onClick={() => setShowForm(true)}
        >
          <Plus size={18} />
          Add Doctor
        </button>
      </div>

      {/* ADD DOCTOR FORM */}

      {showForm && (
        <div className="form-card">

          <div className="form-header">
            <h2>Add New Doctor</h2>

            <button
              className="close-button"
              onClick={() => setShowForm(false)}
            >
              <X size={20} />
            </button>
          </div>

          <form onSubmit={handleAddDoctor} className="add-form">

            <div className="form-group">
              <label>Doctor Name</label>
              <input
                type="text"
                name="name"
                placeholder="Enter doctor name"
                value={newDoctor.name}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Specialization</label>
              <input
                type="text"
                name="specialization"
                placeholder="e.g. Cardiologist"
                value={newDoctor.specialization}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Department</label>
              <select
                name="department"
                value={newDoctor.department}
                onChange={handleChange}
              >
                <option value="">Select Department</option>
                <option value="Cardiology">Cardiology</option>
                <option value="Neurology">Neurology</option>
                <option value="Pediatrics">Pediatrics</option>
                <option value="Orthopedics">Orthopedics</option>
                <option value="Dermatology">Dermatology</option>
              </select>
            </div>

            <div className="form-group">
              <label>Experience</label>
              <input
                type="number"
                name="experience"
                placeholder="Years"
                value={newDoctor.experience}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Status</label>
              <select
                name="status"
                value={newDoctor.status}
                onChange={handleChange}
              >
                <option value="Available">Available</option>
                <option value="Busy">Busy</option>
                <option value="On Leave">On Leave</option>
              </select>
            </div>

            <button type="submit" className="primary-button">
              <Plus size={18} />
              Add Doctor
            </button>

          </form>
        </div>
      )}

      {/* Statistics */}

      <div className="mini-stats">

        <div className="mini-stat">
          <UserRound size={22} />
          <div>
            <span>Total Doctors</span>
            <strong>{doctors.length}</strong>
          </div>
        </div>

        <div className="mini-stat">
          <UserRound size={22} />
          <div>
            <span>Available</span>
            <strong>
              {doctors.filter((d) => d.status === "Available").length}
            </strong>
          </div>
        </div>

        <div className="mini-stat">
          <UserRound size={22} />
          <div>
            <span>On Leave</span>
            <strong>
              {doctors.filter((d) => d.status === "On Leave").length}
            </strong>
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

          <select
  className="filter-select"
  value={departmentFilter}
  onChange={(e) => setDepartmentFilter(e.target.value)}
>
            <option>All Departments</option>
            <option>Cardiology</option>
            <option>Neurology</option>
            <option>Pediatrics</option>
            <option>Orthopedics</option>
            <option>Dermatology</option>
          </select>

        </div>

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

            {filteredDoctors.map((doctor) => (

              <tr key={doctor.id}>

                <td>
                  <div className="person-cell">
                    <div className="person-avatar">
                      {doctor.name.replace("Dr. ", "").charAt(0)}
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

                <td className="action-cell">

  <button
    className="action-button"
    onClick={() =>
      setOpenMenu(
        openMenu === doctor.id
          ? null
          : doctor.id
      )
    }
  >
    <MoreVertical size={18} />
  </button>

  {openMenu === doctor.id && (

    <div className="action-menu">

      <button>
        <Eye size={16} />
        View
      </button>

      <button>
        <Pencil size={16} />
        Edit
      </button>

      <button
        className="delete-action"
        onClick={() =>
          handleDelete(doctor.id)
        }
      >
        <Trash2 size={16} />
        Delete
      </button>

    </div>

  )}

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
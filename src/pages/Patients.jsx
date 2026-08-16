import { useState } from "react";
import {
  Search,
  Plus,
  MoreVertical,
  Users,
  X,
  Eye,
  Pencil,
  Trash2,
} from "lucide-react";

const initialPatients = [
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
  const [patients, setPatients] = useState(initialPatients);

  const [showForm, setShowForm] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);

  const [newPatient, setNewPatient] = useState({
    name: "",
    age: "",
    gender: "",
    department: "",
    doctor: "",
    status: "Outpatient",
  });

  const handleChange = (e) => {
    setNewPatient({
      ...newPatient,
      [e.target.name]: e.target.value,
    });
  };

  const handleAddPatient = (e) => {
    e.preventDefault();

    if (
      !newPatient.name ||
      !newPatient.age ||
      !newPatient.gender ||
      !newPatient.department ||
      !newPatient.doctor
    ) {
      alert("Please fill all the fields");
      return;
    }

    const newId = `PT-${1001 + patients.length}`;

    const patient = {
      id: newId,
      name: newPatient.name,
      age: Number(newPatient.age),
      gender: newPatient.gender,
      department: newPatient.department,
      doctor: newPatient.doctor,
      status: newPatient.status,
    };

    setPatients([...patients, patient]);

    setNewPatient({
      name: "",
      age: "",
      gender: "",
      department: "",
      doctor: "",
      status: "Outpatient",
    });

    setShowForm(false);
  };

  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this patient?"
    );

    if (confirmDelete) {
      setPatients(patients.filter((patient) => patient.id !== id));
      setOpenMenu(null);
    }
  };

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

        <button
          className="primary-button"
          onClick={() => setShowForm(true)}
        >
          <Plus size={18} />
          Add Patient
        </button>

      </div>


      {/* ADD PATIENT FORM */}

      {showForm && (
        <div className="form-card">

          <div className="form-header">

            <h2>Add New Patient</h2>

            <button
              className="close-button"
              onClick={() => setShowForm(false)}
            >
              <X size={20} />
            </button>

          </div>


          <form
            onSubmit={handleAddPatient}
            className="add-form"
          >

            <div className="form-group">
              <label>Patient Name</label>

              <input
                type="text"
                name="name"
                placeholder="Enter patient name"
                value={newPatient.name}
                onChange={handleChange}
              />
            </div>


            <div className="form-group">
              <label>Age</label>

              <input
                type="number"
                name="age"
                placeholder="Enter age"
                value={newPatient.age}
                onChange={handleChange}
              />
            </div>


            <div className="form-group">
              <label>Gender</label>

              <select
                name="gender"
                value={newPatient.gender}
                onChange={handleChange}
              >
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>


            <div className="form-group">
              <label>Department</label>

              <select
                name="department"
                value={newPatient.department}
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
              <label>Doctor</label>

              <select
                name="doctor"
                value={newPatient.doctor}
                onChange={handleChange}
              >
                <option value="">Select Doctor</option>
                <option value="Dr. Sarah Wilson">
                  Dr. Sarah Wilson
                </option>
                <option value="Dr. Michael Brown">
                  Dr. Michael Brown
                </option>
                <option value="Dr. Emily Davis">
                  Dr. Emily Davis
                </option>
                <option value="Dr. James Anderson">
                  Dr. James Anderson
                </option>
                <option value="Dr. Olivia Martinez">
                  Dr. Olivia Martinez
                </option>
              </select>
            </div>


            <div className="form-group">
              <label>Status</label>

              <select
                name="status"
                value={newPatient.status}
                onChange={handleChange}
              >
                <option value="Outpatient">Outpatient</option>
                <option value="Admitted">Admitted</option>
                <option value="Discharged">Discharged</option>
              </select>
            </div>


            <button
              type="submit"
              className="primary-button"
            >
              <Plus size={18} />
              Add Patient
            </button>

          </form>

        </div>
      )}


      {/* Statistics */}

      <div className="mini-stats">

        <div className="mini-stat">
          <Users size={22} />

          <div>
            <span>Total Patients</span>
            <strong>{patients.length}</strong>
          </div>
        </div>


        <div className="mini-stat">
          <Users size={22} />

          <div>
            <span>New Patients</span>
            <strong>{patients.length}</strong>
          </div>
        </div>


        <div className="mini-stat">
          <Users size={22} />

          <div>
            <span>Admitted</span>

            <strong>
              {
                patients.filter(
                  (patient) =>
                    patient.status === "Admitted"
                ).length
              }
            </strong>

          </div>
        </div>


        <div className="mini-stat">
          <Users size={22} />

          <div>
            <span>Discharged</span>

            <strong>
              {
                patients.filter(
                  (patient) =>
                    patient.status === "Discharged"
                ).length
              }
            </strong>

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


                <td>{patient.id}</td>

                <td>{patient.age}</td>

                <td>{patient.gender}</td>

                <td>{patient.department}</td>

                <td>{patient.doctor}</td>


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


                <td className="action-cell">

                  <button
                    className="action-button"
                    onClick={() =>
                      setOpenMenu(
                        openMenu === patient.id
                          ? null
                          : patient.id
                      )
                    }
                  >
                    <MoreVertical size={18} />
                  </button>


                  {openMenu === patient.id && (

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
                          handleDelete(patient.id)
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

export default Patients;
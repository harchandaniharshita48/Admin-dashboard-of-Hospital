import { useState } from "react";
import { HeartPulse, UserRound, Stethoscope, Users } from "lucide-react";

function Login({ onLogin }) {

  const [name, setName] = useState("");
  const [role, setRole] = useState("");

  const handleLogin = (e) => {
  e.preventDefault();

  if (!name.trim()) {
    alert("Please enter your name");
    return;
  }

  if (!role) {
    alert("Please select who you are");
    return;
  }

  onLogin({
    name: name.trim(),
    role: role
  });
};

  return (
    <div className="login-page">

      <div className="login-container">

        <div className="login-logo">
          <HeartPulse size={55} strokeWidth={1.8} />
        </div>

        <h1>MedCare</h1>

        <p className="login-subtitle">
          Hospital Management System
        </p>

        <form onSubmit={handleLogin} className="login-form">

          <label>Enter your name</label>

          <div className="login-input">
            <UserRound size={18} />

            <input
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>


          <label>Who are you?</label>

          <div className="role-options">

            <button
              type="button"
              className={role === "Administrator" ? "role-option active" : "role-option"}
              onClick={() => setRole("Administrator")}
            >
              <Users size={20} />
              <span>Administrator</span>
            </button>

            <button
              type="button"
              className={role === "Doctor" ? "role-option active" : "role-option"}
              onClick={() => setRole("Doctor")}
            >
              <Stethoscope size={20} />
              <span>Doctor</span>
            </button>

            <button
              type="button"
              className={role === "Patient" ? "role-option active" : "role-option"}
              onClick={() => setRole("Patient")}
            >
              <UserRound size={20} />
              <span>Patient</span>
            </button>

          </div>


          <button type="submit" className="login-button">
            Login
          </button>

        </form>

      </div>

    </div>
  );
}

export default Login;
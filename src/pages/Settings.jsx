import {
  UserRound,
  Building2,
  Bell,
  Lock,
  Save,
} from "lucide-react";

function Settings() {
  return (
    <div className="page-content">

      {/* Header */}

      <div className="page-header">

        <div>
          <h1>Settings</h1>

          <p>
            Manage your account and hospital preferences.
          </p>
        </div>

        <button className="primary-button">
          <Save size={17} />
          Save Changes
        </button>

      </div>


      <div className="settings-grid">

        {/* Profile */}

        <div className="settings-card">

          <div className="settings-card-header">

            <div className="settings-icon">
              <UserRound size={20} />
            </div>

            <div>
              <h2>Admin Profile</h2>
              <p>Manage your personal information.</p>
            </div>

          </div>


          <div className="settings-form">

            <div className="form-group">

              <label>Full Name</label>

              <input
                type="text"
                defaultValue="Administrator"
              />

            </div>


            <div className="form-group">

              <label>Email Address</label>

              <input
                type="email"
                defaultValue="admin@medcare.com"
              />

            </div>


            <div className="form-group">

              <label>Phone Number</label>

              <input
                type="text"
                defaultValue="+91 98765 43210"
              />

            </div>


            <div className="form-group">

              <label>Role</label>

              <input
                type="text"
                defaultValue="Hospital Administrator"
                disabled
              />

            </div>

          </div>

        </div>


        {/* Hospital Information */}

        <div className="settings-card">

          <div className="settings-card-header">

            <div className="settings-icon">
              <Building2 size={20} />
            </div>

            <div>
              <h2>Hospital Information</h2>
              <p>Manage hospital details.</p>
            </div>

          </div>


          <div className="settings-form">

            <div className="form-group">

              <label>Hospital Name</label>

              <input
                type="text"
                defaultValue="MedCare Hospital"
              />

            </div>


            <div className="form-group">

              <label>Hospital Email</label>

              <input
                type="email"
                defaultValue="contact@medcare.com"
              />

            </div>


            <div className="form-group">

              <label>Contact Number</label>

              <input
                type="text"
                defaultValue="+91 98765 00000"
              />

            </div>


            <div className="form-group">

              <label>Address</label>

              <input
                type="text"
                defaultValue="Bhopal, Madhya Pradesh"
              />

            </div>

          </div>

        </div>


        {/* Notifications */}

        <div className="settings-card">

          <div className="settings-card-header">

            <div className="settings-icon">
              <Bell size={20} />
            </div>

            <div>
              <h2>Notifications</h2>
              <p>Control your notification preferences.</p>
            </div>

          </div>


          <div className="settings-options">

            <div className="setting-option">

              <div>
                <strong>Appointment Alerts</strong>
                <span>
                  Receive notifications for new appointments.
                </span>
              </div>

              <label className="toggle">
                <input type="checkbox" defaultChecked />
                <span></span>
              </label>

            </div>


            <div className="setting-option">

              <div>
                <strong>Patient Updates</strong>
                <span>
                  Get notified when patient records change.
                </span>
              </div>

              <label className="toggle">
                <input type="checkbox" defaultChecked />
                <span></span>
              </label>

            </div>


            <div className="setting-option">

              <div>
                <strong>Doctor Availability</strong>
                <span>
                  Receive doctor availability updates.
                </span>
              </div>

              <label className="toggle">
                <input type="checkbox" />
                <span></span>
              </label>

            </div>

          </div>

        </div>


        {/* Security */}

        <div className="settings-card">

          <div className="settings-card-header">

            <div className="settings-icon">
              <Lock size={20} />
            </div>

            <div>
              <h2>Security</h2>
              <p>Manage your account security.</p>
            </div>

          </div>


          <div className="settings-form">

            <div className="form-group">

              <label>Current Password</label>

              <input
                type="password"
                placeholder="Enter current password"
              />

            </div>


            <div className="form-group">

              <label>New Password</label>

              <input
                type="password"
                placeholder="Enter new password"
              />

            </div>


            <div className="form-group">

              <label>Confirm Password</label>

              <input
                type="password"
                placeholder="Confirm new password"
              />

            </div>

          </div>


          <button className="secondary-button">
            Change Password
          </button>

        </div>

      </div>

    </div>
  );
}

export default Settings;
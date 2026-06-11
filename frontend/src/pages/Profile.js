import { useState } from 'react';
import './Page.css';
import './Profile.css';

function Profile({ onLogout }) {
  const storedUser = JSON.parse(localStorage.getItem('roms_user')) || {};

  const getEmail = (username) => `${username}@roms.com`;

  const [formData, setFormData] = useState({
    fullName: storedUser.role || 'User',
    email: getEmail(storedUser.username || 'user'),
    role: storedUser.role || 'User',
  });

  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSaveChanges = () => {
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  const handleLogout = () => {
    localStorage.removeItem('roms_user');
    onLogout();
  };

  const handleChangePhoto = () => {
    console.log('Opening file picker for photo change...');
  };

  return (
    <div className="page">
      <div className="profile-header">
        <h1>User Profile</h1>
        <div className="profile-user-label">{formData.fullName}</div>
      </div>

      <div className="profile-card">
        <div className="profile-avatar-section">
          <div className="profile-avatar-placeholder" />
          <div className="profile-info">
            <h2 className="profile-name">{formData.fullName}</h2>
            <p className="profile-email">{formData.email}</p>
          </div>
        </div>
        <button className="profile-photo-btn" onClick={handleChangePhoto}>
          Change Photo
        </button>
      </div>

      <div className="profile-section">
        <h3 className="profile-section-title">Personal Information</h3>

        <div className="profile-form-group">
          <label className="profile-label">Full Name</label>
          <input
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleInputChange}
            className="profile-input"
            placeholder="Full Name"
          />
        </div>

        <div className="profile-form-group">
          <label className="profile-label">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            className="profile-input"
            placeholder="Email"
          />
        </div>

        <div className="profile-form-group">
          <label className="profile-label">Role</label>
          <input
            type="text"
            name="role"
            value={formData.role}
            onChange={handleInputChange}
            className="profile-input"
            placeholder="Role"
            readOnly
          />
        </div>

        {saveSuccess && (
          <div className="profile-save-message">
            Changes saved successfully
          </div>
        )}

        <button className="profile-save-btn" onClick={handleSaveChanges}>
          Save Changes
        </button>
      </div>

      <div className="profile-logout-section">
        <button className="profile-logout-btn" onClick={handleLogout}>
          Log Out
        </button>
      </div>
    </div>
  );
}

export default Profile;
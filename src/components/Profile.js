import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Profile = () => {
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '+1 (555) 123-4567',
    bio: 'Hey there! I am using this chat app.',
    avatar: 'https://via.placeholder.com/100/607D8B/ffffff?text=JD',
    status: 'Available'
  });

  const handleInputChange = (field, value) => {
    setProfile(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSave = () => {
    setIsEditing(false);
    // Here you would typically save to backend
    console.log('Profile saved:', profile);
  };

  const handleCancel = () => {
    setIsEditing(false);
    // Reset changes (in real app, you'd have original data stored)
  };

  const handleBack = () => {
    navigate('/');
  };

  return (
    <div className="profile-container">
      <div className="profile-header">
        <button className="back-button" onClick={handleBack}>
          ←
        </button>
        <h1>Profile</h1>
        {!isEditing ? (
          <button className="edit-button" onClick={() => setIsEditing(true)}>
            Edit
          </button>
        ) : (
          <div className="edit-actions">
            <button className="cancel-button" onClick={handleCancel}>
              Cancel
            </button>
            <button className="save-button" onClick={handleSave}>
              Save
            </button>
          </div>
        )}
      </div>

      <div className="profile-content">
        <div className="profile-avatar-section">
          <div className="profile-avatar-large">
            <img src={profile.avatar} alt={profile.name} />
          </div>
          {isEditing && (
            <button className="change-avatar-button">
              Change Photo
            </button>
          )}
        </div>

        <div className="profile-form">
          <div className="form-group">
            <label htmlFor="name">Name</label>
            {isEditing ? (
              <input
                type="text"
                id="name"
                value={profile.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                className="form-input"
              />
            ) : (
              <p className="form-display">{profile.name}</p>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>
            {isEditing ? (
              <input
                type="email"
                id="email"
                value={profile.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                className="form-input"
              />
            ) : (
              <p className="form-display">{profile.email}</p>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="phone">Phone</label>
            {isEditing ? (
              <input
                type="tel"
                id="phone"
                value={profile.phone}
                onChange={(e) => handleInputChange('phone', e.target.value)}
                className="form-input"
              />
            ) : (
              <p className="form-display">{profile.phone}</p>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="status">Status</label>
            {isEditing ? (
              <select
                id="status"
                value={profile.status}
                onChange={(e) => handleInputChange('status', e.target.value)}
                className="form-select"
              >
                <option value="Available">Available</option>
                <option value="Busy">Busy</option>
                <option value="Away">Away</option>
                <option value="Do Not Disturb">Do Not Disturb</option>
                <option value="Invisible">Invisible</option>
              </select>
            ) : (
              <p className="form-display">
                <span className={`status-indicator status-${profile.status.toLowerCase().replace(' ', '-')}`}>
                  {profile.status}
                </span>
              </p>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="bio">Bio</label>
            {isEditing ? (
              <textarea
                id="bio"
                value={profile.bio}
                onChange={(e) => handleInputChange('bio', e.target.value)}
                className="form-textarea"
                rows="3"
                maxLength="150"
              />
            ) : (
              <p className="form-display">{profile.bio}</p>
            )}
            {isEditing && (
              <small className="char-count">
                {profile.bio.length}/150 characters
              </small>
            )}
          </div>
        </div>

        <div className="profile-actions">
          {!isEditing && (
            <>
              <button className="action-button secondary">
                Change Password
              </button>
              <button className="action-button secondary">
                Privacy Settings
              </button>
              <button className="action-button danger">
                Sign Out
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;

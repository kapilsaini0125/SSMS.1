import React from 'react'

const Profile = () => {
  return (
    <div className="profile-card">
            <img 
              src="https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/4124b1f0-d52c-4543-b55e-755b7c8bb5cd.png" 
              alt="User profile picture showing a smiling person with warm lighting" 
              className="profile-image" 
            />
            <h3 className="profile-name">Sarah Johnson</h3>
            <p className="user-details">28 • Software Engineer • New York</p>
            
            <div className="profile-stats">
              <div className="stat">
                <div className="stat-number">127</div>
                <div>Matches</div>
              </div>
              <div className="stat">
                <div className="stat-number">89%</div>
                <div>Profile Score</div>
              </div>
            </div>

            <div className="action-buttons">
              <button className="btn btn-primary">
                <i className="fas fa-edit"></i>Edit Profile
              </button>
            </div>
          </div>
  )
}

export default Profile;

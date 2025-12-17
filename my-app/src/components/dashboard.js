import React from 'react'
import {useNavigate} from 'react-router-dom'

const Dashboard = () => {
  const navigate = useNavigate();

  return (
    <div id="app-page">
        <div className="main-content">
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
              <button className="btn btn-primary" onClick = {() => {
                navigate('/edit');
              }}>
                <i className="fas fa-edit"></i>Edit Profile
              </button>
            </div>
          </div>

          <div className="dating-feed">
            <div className="feed-header">
              <h2 className="feed-title">Discover People</h2>
              <p>Swipe right to like, left to pass</p>
            </div>

             <div className="user-card">
              <img 
                src="https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/21a611af-ee86-4011-837f-3e56cfd3bd04.png" 
                alt="Professional portrait of Alex Chen smiling in casual business attire" 
                className="user-image" 
              />
              <div className="user-info">
                <h3 className="user-name">Alex Chen, 29</h3>
                <p className="user-details">Architect • Tokyo • 15km away</p>
                <div className="user-tags">
                  <span className="tag">Art Lover</span>
                  <span className="tag">Travel</span>
                  <span className="tag">Foodie</span>
                </div>
                <div className="action-buttons">
                  <button className="btn btn-pass" >
                    <i className="fas fa-times"></i>Pass
                  </button>
                  <button className="btn btn-like" >
                    <i className="fas fa-heart"></i>Like
                  </button>
                </div>
              </div>
            </div>

            <div className="user-card">
              <img 
                src="https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/19327b22-4b75-4781-bc83-e2acd83606a8.png" 
                alt="Portrait of Maria Rodriguez laughing in natural outdoor lighting" 
                className="user-image" 
              />
              <div className="user-info">
                <h3 className="user-name">Maria Rodriguez, 26</h3>
                <p className="user-details">Photographer • Barcelona • 8km away</p>
                <div className="user-tags">
                  <span className="tag">Adventure</span>
                  <span className="tag">Music</span>
                  <span className="tag">Yoga</span>
                </div>
                <div className="action-buttons">
                  <button className="btn btn-pass" >
                    <i className="fas fa-times"></i>Pass
                  </button>
                  <button className="btn btn-like" >
                    <i className="fas fa-heart"></i>Like
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="sidebar">
            <div className="sidebar-section">
              <h3 className="sidebar-title">Recent Matches</h3>
              <div className="match-list">
                <div className="match-item">
                  <img 
                    src="https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/98d8d1a2-a9f4-4d8b-98f3-247b91759689.png" 
                    alt="Profile picture of David Kim with stylish glasses" 
                    className="match-image" 
                  />
                  <div>
                    <div>David Kim</div>
                    <small>Online now</small>
                  </div>
                </div>
                <div className="match-item">
                  <img 
                    src="https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/0e061b30-8f6e-4d38-b47b-8a03acf3d3c8.png" 
                    alt="Profile picture of Emily Watson with natural makeup" 
                    className="match-image" 
                  />
                  <div>
                    <div>Emily Watson</div>
                    <small>Active 2h ago</small>
                  </div>
                </div>
                <div className="match-item">
                  <img 
                    src="https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/64adc29f-2609-4a49-91c4-28034c979804.png" 
                    alt="Profile picture of James Wilson in professional attire" 
                    className="match-image" 
                  />
                  <div>
                    <div>James Wilson</div>
                    <small>Active 5h ago</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
  )
}

export default Dashboard;

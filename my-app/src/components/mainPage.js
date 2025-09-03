import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {useNavigate} from 'react-router-dom';

const MainPage = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [highContrastMode, setHighContrastMode] = useState(false);
  const [largeTextMode, setLargeTextMode] = useState(false);
  
  const navigate= useNavigate();
  
  useEffect(() => {
    // Apply accessibility modes to body
    document.body.classList.toggle('high-contrast', highContrastMode);
    document.body.classList.toggle('large-text', largeTextMode);
  }, [highContrastMode, largeTextMode]);

  const showPage = (pageId) => {
    setCurrentPage(pageId);
  };

  const handleLike = (e) => {
    const btn = e.target.closest('.btn-like') || e.target;
    btn.innerHTML = '<i class="fas fa-check"></i>Liked!';
    btn.style.background = 'var(--success)';
    setTimeout(() => {
      const card = btn.closest('.user-card');
      card.style.opacity = '0';
      setTimeout(() => {
        card.remove();
      }, 300);
    }, 1000);
  };

  const handlePass = (e) => {
    const btn = e.target.closest('.btn-pass') || e.target;
    btn.innerHTML = '<i class="fas fa-times"></i>Passed';
    btn.style.background = 'var(--gray-600)';
    setTimeout(() => {
      const card = btn.closest('.user-card');
      card.style.opacity = '0';
      setTimeout(() => {
        card.remove();
      }, 300);
    }, 1000);
  };

    
  const toggleHighContrast = () => {
    setHighContrastMode(!highContrastMode);
  };

  const toggleLargeText = () => {
    setLargeTextMode(!largeTextMode);
  };

  // Add keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight') {
        const likeBtn = document.querySelector('.btn-like');
        if (likeBtn) likeBtn.click();
      } else if (e.key === 'ArrowLeft') {
        const passBtn = document.querySelector('.btn-pass');
        if (passBtn) passBtn.click();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [currentPage]);

  return (
    <div className="container">
      {/* Home Page */}
      <div id="home-page" className={`page-content ${currentPage === 'home' ? 'active' : ''}`}>
        <div className="hero-section">
          <h1 className="hero-title">Find Your Perfect Match</h1>
          <p className="hero-subtitle">Connect with like-minded people and build meaningful relationships in a safe, modern dating environment.</p>
          <div className="hero-buttons">
            <button className="btn btn-primary" onClick={() => navigate('/account')}>
              <i className="fas fa-user-plus"></i>Get Started
            </button>
            
          </div>
        </div>

        <div className="features-section">
          <div className="feature-card">
            <div className="feature-icon">
              <i className="fas fa-shield-alt"></i>
            </div>
            <h3 className="feature-title">Safe & Secure</h3>
            <p className="feature-description">Advanced verification and moderation to ensure a safe dating experience for everyone.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              <i className="fas fa-brain"></i>
            </div>
            <h3 className="feature-title">Smart Matching</h3>
            <p className="feature-description">AI-powered matching algorithm that learns your preferences over time.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              <i className="fas fa-globe"></i>
            </div>
            <h3 className="feature-title">Global Community</h3>
            <p className="feature-description">Connect with people from around the world who share your interests and values.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MainPage;
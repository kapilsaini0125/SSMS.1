import {React, useState} from 'react';
import axios from 'axios';
import {useNavigate} from 'react-router-dom';

const Accounts = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate= useNavigate();

  const handleLoginSubmit = async (e) => {
      e.preventDefault();
      if (email && password) {
        console.log("on login");
        const result= await axios.get('http://localhost:5000/signin', {
          params: {
              e: email,
              p: password
          }
        });
        if(result.data){
        alert(`Welcome To ConnectHeart`);
        navigate('/dashboard');
        }
        else{
          alert(`wrong Email or Password`);
        }
      }
    };
    
    const showSignup = async () => {
      const result= await axios.post('http://localhost:5000/signup', {
        e: email,
        p: password
      });
  
      if(result){
       
      }
    };
  
    const changePassword = async () => {
      console.log("changing password");
      const result= await axios.put('http://localhost:5000/changepassword', {})
    }

  return (
     <div id="login-page" >
        <div className="login-container">
          <div className="login-header">
            <h2 className="login-title">Welcome Back</h2>
            <p className="login-subtitle">Sign in to continue your journey</p>
          </div>

          <form id="login-form" onSubmit={handleLoginSubmit}>
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input 
                type="email" 
                className="form-input" 
                id="email" 
                placeholder="Enter your email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required 
              />
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <input 
                type="password" 
                className="form-input" 
                id="password" 
                placeholder="Enter your password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required 
              />
            </div>

            <div className="form-options">
              <label className="remember-me">
                <input type="checkbox" />
                Remember me
              </label>
              <a href="#" className="forgot-password" onClick={() => {
                navigate('/changePassword');
              }}>Forgot password?</a>
            </div>

            <button type="submit" className="login-btn">
              <i className="fas fa-sign-in-alt"></i>Sign In
            </button>
          </form>

          <div className="signup-link">
            Don't have an account? <a href="#" onClick={showSignup}>Sign up now</a>
          </div>

          <div className="social-login">
            <div className="social-divider">Or continue with</div>
            <div className="social-buttons">
              <button className="social-btn">
                <i className="fab fa-google"></i>Google
              </button>
              <button className="social-btn">
                <i className="fab fa-facebook"></i>Facebook
              </button>
              <button className="social-btn">
                <i className="fab fa-apple"></i>Twiter
              </button>
            </div>
          </div>
        </div>
      </div>

  )
}

export default Accounts;

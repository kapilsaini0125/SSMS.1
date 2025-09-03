import {React, useState, useEffect} from 'react'

const Handel = () => {
  const [password, setPassword]= useState('');

  const changePassword = async () => {
   console.log("changing Password");
  }

  return (
    <div className="form-group">
              <label className="form-label" htmlFor="password">Password</label>
              <input 
                type="password" 
                className="form-input" 
                id="password" 
                placeholder="Enter your password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required 
              />
              <button onClick= {() =>{
                    changePassword();
              }}
              >Change Password</button>
            </div>
  )
}

export default Handel;

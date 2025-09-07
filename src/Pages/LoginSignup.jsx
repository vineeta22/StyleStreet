/*import React from 'react'
import "../CSS/LoginSignup.css"
const LoginSignup = () => {
  return (
    <div className='loginsignup'>
      <div className="loginsignup-container">
        <h1>Sign Up</h1>
        <div className='loginsignup-fields'>
          <input type='text' placeholder='Your Name'/>
          <input type='email' placeholder='Email Address'/>
          <input type='password' placeholder='Password'/>
          <button>Continue</button>
        </div>
        
        <p className="loginsignup-login">
          Already have an account ? <span>Login here</span>
        </p>
        <div className='loginsignup-agree'>
          <input type='checkbox' name='' id=''/>
          <p>By continuing, i agree to the terms of use & privacy policy.</p>
        </div>
      </div>
    </div>
  )
}

export default LoginSignup 


*/

import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserContext } from '../Context/UserContext';
import "../CSS/LoginSignup.css";

const LoginSignup = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [agree, setAgree] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();
  const { loginUser } = useContext(UserContext);

  const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleSignup = () => {
    if (!name || !email || !password) return alert("Please fill all fields");
    if (!isValidEmail(email)) return alert("Please enter a valid email");
    if (!agree) return alert("You must agree to the terms");

    const users = JSON.parse(localStorage.getItem("users")) || [];
    if (users.find(u => u.email === email)) return alert("Email already exists");

    const newUser = { name, email, password };
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));

    loginUser(newUser);
    alert("Signup successful!");
    navigate("/");
  };

  const handleLogin = () => {
    if (!email || !password) return alert("Please fill all fields");
    if (!isValidEmail(email)) return alert("Please enter a valid email");

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find(u => u.email === email && u.password === password);
    if (!user) return alert("Invalid email or password");

    loginUser(user);
    alert("Login successful!");
    navigate("/");
  };

  const handleSubmit = () => isLogin ? handleLogin() : handleSignup();
  const handleCancel = () => navigate("/");

  return (
    <div className='loginsignup'>
      <div className="loginsignup-container" style={{ position: "relative" }}>
        <button
          onClick={handleCancel}
          style={{
            position: "absolute",
            top: "15px",
            right: "15px",
            width: "35px",
            height: "35px",
            borderRadius: "50%",
            border: "none",
            backgroundColor: "#ff4141",
            color: "white",
            fontSize: "18px",
            fontWeight: "bold",
            cursor: "pointer",
            boxShadow: "0px 2px 6px rgba(0,0,0,0.2)"
          }}
        >⨯</button>

        <h1>{isLogin ? "Login" : "Sign Up"}</h1>
        <div className='loginsignup-fields'>
          {!isLogin && (
            <input
              type='text'
              placeholder='Your Name'
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          )}
          <input
            type='email'
            placeholder='Email Address'
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <div style={{ position: "relative", width: "100%" }}>
            <input
              type={showPassword ? "text" : "password"}
              placeholder='Password'
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{ width: "100%", paddingRight: "40px" }}
            />
            <span
              onClick={() => setShowPassword(!showPassword)}
              style={{
                position: "absolute",
                right: "10px",
                top: "50%",
                transform: "translateY(-50%)",
                cursor: "pointer",
                fontSize: "14px",
                color: "#555"
              }}
            >{showPassword ? "🙈" : "👁️"}</span>
          </div>

          {!isLogin && (
            <div className='loginsignup-agree'>
              <input
                type='checkbox'
                checked={agree}
                onChange={() => setAgree(!agree)}
              />
              <p>By continuing, I agree to the terms of use & privacy policy.</p>
            </div>
          )}

          <button onClick={handleSubmit}>{isLogin ? "Login" : "Sign Up"}</button>
        </div>

        <p className="loginsignup-login">
          {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
          <span
            onClick={() => setIsLogin(!isLogin)}
            style={{ cursor: "pointer", color: "#ff4141" }}
          >
            {isLogin ? "Sign Up here" : "Login here"}
          </span>
        </p>
      </div>
    </div>
  );
};

export default LoginSignup;

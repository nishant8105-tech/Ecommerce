import React, { useState } from 'react'
import './loginSignup.css'

const BACKEND_URL = `http://${window.location.hostname}:4000`;

const LoginSignup = () => {

  const [state, setState] = useState('Login');
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: ""
  });

  const changeHandler = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  const login = async () => {
    console.log("Login Function Executed", formData);
    let responseData;
    try {
      const response = await fetch(`${BACKEND_URL}/login`, {
        method: 'POST',
        headers: {
          Accept: 'application/form-data',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password
        }),
      });
      responseData = await response.json();
      if (responseData.success) {
        localStorage.setItem('auth-token', responseData.token);
        window.location.replace("/");
      } else {
        alert(responseData.errors || responseData.error || "Login failed");
      }
    } catch (err) {
      console.error(err);
      alert("Error logging in. Make sure the backend server is running.");
    }
  }

  const signup = async () => {
    console.log("Signup Function Executed", formData);
    let responseData;
    try {
      const response = await fetch(`${BACKEND_URL}/signup`, {
        method: 'POST',
        headers: {
          Accept: 'application/form-data',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username: formData.username,
          email: formData.email,
          password: formData.password
        }),
      });
      responseData = await response.json();
      if (responseData.success) {
        localStorage.setItem('auth-token', responseData.token);
        window.location.replace("/");
      } else {
        alert(responseData.errors || responseData.error || "Sign Up failed");
      }
    } catch (err) {
      console.error(err);
      alert("Error signing up. Make sure the backend server is running.");
    }
  }

  return (
    <div className="LoginSignup">
      <div className="login-signupContainer">
        <h1>{state}</h1>
        <div className="loginsignup-fields">
          {state === "Sign Up" ? <input type="text" name="username" value={formData.username} onChange={changeHandler} placeholder='your name' /> : null}
          <input type="email" name="email" value={formData.email} onChange={changeHandler} placeholder='your email' />
          <input type="password" name="password" value={formData.password} onChange={changeHandler} placeholder='your password' />
        </div>
        <button onClick={() => { state === "Login" ? login() : signup() }}>Continue</button>
        {state === "Sign Up"
          ? <p className="loginsign-login">Already have an account? <span onClick={() => { setState("Login") }}>Login here</span></p>
          : <p className="loginsign-login">Create an account? <span onClick={() => { setState("Sign Up") }}>Click here</span></p>
        }
        <div className="loginSignup-agree">
          <input type="checkbox" name='' id='' />
          <p>By continuing, you agree to our Terms of Service and Privacy Policy.</p>
        </div>
      </div>
    </div>
  )
}

export default LoginSignup


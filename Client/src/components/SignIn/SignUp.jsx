import React, { useState } from 'react';
import './SignUp.css';
import { GoogleLogin } from '@react-oauth/google';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux'; // Import dispatch to dispatch actions
import { loginSuccess } from '../../Feactures/userSlice'; // Import the loginSuccess action

const SignUp = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch(); // Initialize dispatch

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const [isLoading, setIsLoading] = useState(false); // Loading state

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    setIsLoading(true); // Set loading state to true while submitting

    try {
      const res = await fetch('http://localhost:5000/users/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: form.fullName,
          email: form.email,
          password: form.password,
          confirmPassword: form.confirmPassword,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || 'Signup failed');
      } else {
        alert('Signup successful');
        // Dispatch loginSuccess to store user in Redux after signup
        dispatch(loginSuccess(data.user));
        navigate('/login'); // redirect to login after successful signup
      }
    } catch (error) {
      console.error(error);
      alert('Something went wrong');
    } finally {
      setIsLoading(false); // Reset loading state
    }
  };

  const handleGoogleSignUp = async (credentialResponse) => {
    setIsLoading(true); // Set loading state to true

    try {
      const res = await fetch('http://localhost:5000/users/google', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ token: credentialResponse.credential }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.error || 'Google Signup failed');
      } else {
        // Dispatch loginSuccess to store user in Redux after Google signup
        dispatch(loginSuccess(data.user));
        navigate('/'); // redirect after successful signup
      }
    } catch (error) {
      console.error(error);
      alert('Something went wrong');
    } finally {
      setIsLoading(false); // Reset loading state
    }
  };

  return (
    <div className="signup-wrapper">
      <div className="signup-card">
        <h2>Create Account</h2>
        <p className="subtitle">Sign up to get started</p>

        <form onSubmit={handleSubmit} className="signup-form">
          <label>Full Name</label>
          <input
            type="text"
            name="fullName"
            placeholder="Enter your full name"
            value={form.fullName}
            onChange={handleChange}
            required
          />

          <label>Email</label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={form.email}
            onChange={handleChange}
            required
          />

          <label>Password</label>
          <input
            type="password"
            name="password"
            placeholder="Enter password"
            value={form.password}
            onChange={handleChange}
            required
          />

          <label>Confirm Password</label>
          <input
            type="password"
            name="confirmPassword"
            placeholder="Re-enter password"
            value={form.confirmPassword}
            onChange={handleChange}
            required
          />

          <button type="submit" className="signup-button" disabled={isLoading}>
            {isLoading ? 'Signing Up...' : 'Sign Up'}
          </button>
        </form>

        <div className="divider">or</div>

        <div className="google-auth">
          <GoogleLogin
            onSuccess={handleGoogleSignUp}
            onError={() => console.log('Google Sign Up Failed')}
          />
        </div>

        <p className="login-link">
          Already have an account? <Link to="/login">Sign In</Link>
        </p>
      </div>
    </div>
  );
};

export default SignUp;

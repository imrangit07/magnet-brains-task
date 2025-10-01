import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import API from '../api';
import { useAuth } from '../Context/AuthContext';

const CreateUser = () => {
    const { user } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
     isAdmin: false,
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    const { name, value,type,checked } = e.target;
   setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };



  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccess('');
    setLoading(true);
    try {
      
      const response = await API.post('/auth/register', formData,{
        headers:{
          Authorization:`Bearer ${user.token}`
        }
      });
      
      setSuccess('User created successfully! Redirecting...');
    
      setTimeout(() => {
        navigate('/users'); 
      }, 2000);
      
    } catch (err) {
      console.error('Error creating user:', err);
      setErrors({ 
        submit: err.response?.data?.message || 'Failed to create user. Please try again.' 
      });
    } finally {
      setLoading(false);
    }
  };

 

  return (
    <div className="create-user-container">
      <div className="create-user-card">
        <div className="create-user-header">
          <h1 className="create-user-title">Create Account</h1>
        </div>

        <form onSubmit={handleSubmit} className="create-user-form">
          {/* Full Name */}
          <div className="form-group">
            <label htmlFor="fullName" className="form-label">
              Full Name
            </label>
            <input
              id="fullName"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              className="form-input"
            />
            {errors.fullName && <div className="error-message">{errors.fullName}</div>}
          </div>

          {/* Email */}
          <div className="form-group">
            <label htmlFor="email" className="form-label">
              Email Address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email address"
              className="form-input"
            />
            {errors.email && <div className="error-message">{errors.email}</div>}
          </div>

          {/* Password */}
          <div className="form-group">
            <label htmlFor="password" className="form-label">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Create a password"
              className="form-input"
            />
          </div>
           <div className="form-group">
            <label className="form-label-check">
              <input
                type="checkbox"
                id="isAdmin"
                name="isAdmin"
                checked={formData.isAdmin}
                onChange={handleChange}
              />{' '}
              isAdmin
            </label>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="submit-button"
          >
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>

          {/* Success Message */}
          {success && <div className="success-message">{success}</div>}

          {/* Submit Error */}
          {errors.submit && <div className="error-message">{errors.submit}</div>}
        </form>

      </div>
    </div>
  );
};

export default CreateUser;
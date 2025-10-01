import React, { useState, useEffect } from 'react';
import API from '../api'; 
import { useAuth } from '../Context/AuthContext';

const AllUser = () => {
  const {user}=useAuth()
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await API.get('/users');
      setUsers(response.data);
    } catch (err) {
      console.error('Error fetching users:', err);
      setError('Failed to load users. Please try again.');
    } finally {
      setLoading(false);
    }
  };
  

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleDeleteUser = async(userId)=>{
    try {
      const response = await API.delete(`/users/${userId}`,{
       headers:{
        Authorization:`bearer ${user.token}`
       }
      })
      alert(response.data.message)
      fetchUsers()
    } catch (error) {
      console.log(error)
    } 
  }


  const getInitials = (fullName) => {
    if (!fullName) return 'U';
    return fullName
      .split(' ')
      .map(word => word.charAt(0))
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  if (loading) {
    return (
      <div className="all-users-container">
        <div className="loading-state">Loading users...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="all-users-container">
        <div className="error-state">
          <p>{error}</p>
          <button 
            onClick={fetchUsers}
            style={{
              marginTop: '1rem',
              padding: '0.5rem 1rem',
              background: '#dc3545',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="all-users-container">
      {/* Header Section */}
      <div className="all-users-header">
        <h1 className="all-users-title">All Users</h1>
        <div>
          <span className="user-count">
            Total Users: {users.length}
          </span>
        </div>
      </div>

      {/* Users Table */}
      {users.length > 0 ? (
        <div className="users-table-container">
          <div className="table-responsive">
            <table className="users-table">
              <thead>
                <tr>
                  <th>User</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Created At</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user._id}>
                    <td>
                      <div className="user-info">
                        <div className="user-avatar">
                          {getInitials(user.name)}
                        </div>
                        <div className="user-details">
                          <span className="user-name">{user.name}</span>
                          <span className="user-id">ID: {user._id.slice(-8)}</span>
                        </div>
                      </div>
                    </td>
                    <td>{user.email}</td>
                    <td>
                      <span style={{ 
                        textTransform: 'capitalize',
                        padding: '0.3rem 0.6rem',
                        borderRadius: '4px',
                        background: user.isAdmin === 'admin' ? '#ffe6e6' : '#e6f3ff',
                        color: user.isAdmin === 'admin' ? '#dc3545' : '#0066cc',
                        fontSize: '0.8rem',
                        fontWeight: '500'
                      }}>
                        {user.isAdmin?"admin":"user"}
                      </span>
                    </td>
                    <td>
                      {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}
                    </td>
                    <td>
                      <div className="user-actions">
                        <button 
                          onClick={() => handleDeleteUser(user._id)}
                          className="action-btn delete-btn"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="empty-state">
          <p>No users found.</p>
          <p>There are no users in the system yet.</p>
        </div>
      )}
    </div>
  );
};

export default AllUser;
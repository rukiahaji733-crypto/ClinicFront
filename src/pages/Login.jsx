import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!username || !password) {
      setError('Please enter both username and password');
      return;
    }

    setLoading(true);
    
    const result = await login(username, password);
    
    setLoading(false);
    
    if (result.success) {
      navigate('/home');
    } else {
      setError(result.error || 'Invalid credentials');
    }
  };

  return (
  <>
<div className='container-sm w-50 mt-5' style={{ marginTop:'100px' }}>
    <h1 className='text-center'>Clinic Appointment System</h1>
    <h1 className='text-center'>Login</h1>
    
    
    
<form method="post" onSubmit={handleSubmit}>
  
  <div className="mb-3">
    <label htmlFor="username" className="form-label">Username</label>
    <input 
      type="text" 
      className="form-control" 
      name='username'
      value={username}
      onChange={(e) => setUsername(e.target.value)}
    />
  </div>
  <div className="mb-3">
    <label htmlFor="exampleInputPassword1" className="form-label">Password</label>
    <input 
      type="password" 
      className="form-control" 
      name='password'
      value={password}
      onChange={(e) => setPassword(e.target.value)}
    />
  </div>
  {error && <div className="alert alert-danger">{error}</div>}
  <button type="submit" className="btn btn-primary">Submit</button>
</form>
<p className="text-center mt-3">Don't have an account? <Link to="/register">Register here</Link></p>
</div>
</> 
  )
}

export default Login

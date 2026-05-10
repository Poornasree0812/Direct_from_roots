import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { useAuth } from '../context/AuthContext';

/**
 * Login Page.
 * Simple, high-contrast UI for easy data entry.
 */
export function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // Connecting to our Mock/Spring backend
      const response = await axios.post('/api/auth/login', { email, password });
      login(response.data.token, {
        id: 'user-id',
        email,
        fullName: response.data.fullName,
        role: response.data.role,
      });
      
      if (response.data.role === 'FARMER') navigate('/farmer');
      else navigate('/marketplace');
    } catch (err) {
      setError('Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white p-8 rounded-2xl shadow-sm border mt-10">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome Back</h1>
      <p className="text-gray-500 mb-8">Sign in to access your farmer or customer account.</p>

      <form onSubmit={handleSubmit} className="space-y-6">
        <Input
          label="Email Address"
          type="email"
          placeholder="name@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <Input
          label="Password"
          type="password"
          placeholder="••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        {error && <p className="text-red-500 font-medium">{error}</p>}
        
        <Button className="w-full" size="lg" type="submit" disabled={loading}>
          {loading ? 'Signing in...' : 'Sign In'}
        </Button>
      </form>

      <div className="mt-8 text-center border-t pt-6">
        <p className="text-gray-600 mb-4">Don't have an account?</p>
        <Link to="/register">
          <Button variant="outline" className="w-full">Create New Account</Button>
        </Link>
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { useAuth } from '../context/AuthContext';
import { User, ShieldCheck, Sprout, ShoppingBag } from 'lucide-react';
import { cn } from '../lib/utils';

export function RegisterPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [role, setRole] = useState<'FARMER' | 'CUSTOMER'>('CUSTOMER');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await axios.post('/api/auth/register', { 
        email, 
        password, 
        fullName, 
        role 
      });
      
      // Auto-login after registration
      login(response.data.token, {
        id: 'user-id',
        email,
        fullName: response.data.fullName,
        role: response.data.role,
      });
      
      if (response.data.role === 'FARMER') navigate('/farmer');
      else navigate('/marketplace');
    } catch (err: any) {
      setError(err.response?.data?.error || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white p-8 rounded-2xl shadow-sm border mt-10">
      <h1 className="text-3xl font-black text-gray-900 mb-2 tracking-tighter">Join Direct Roots</h1>
      <p className="text-gray-500 mb-8 font-medium">Create your account to start your journey.</p>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-2 gap-4">
            <RoleButton 
                active={role === 'CUSTOMER'} 
                onClick={() => setRole('CUSTOMER')} 
                icon={<ShoppingBag className="w-5 h-5" />} 
                label="Customer" 
            />
            <RoleButton 
                active={role === 'FARMER'} 
                onClick={() => setRole('FARMER')} 
                icon={<Sprout className="w-5 h-5" />} 
                label="Farmer" 
            />
        </div>

        <Input
          label="Full Name"
          placeholder="John Doe"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          required
        />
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
        
        {role === 'FARMER' && (
            <div className="bg-amber-50 p-4 rounded-xl border border-amber-100 flex gap-3">
                <ShieldCheck className="w-5 h-5 text-amber-600 shrink-0" />
                <p className="text-xs text-amber-800 leading-tight">
                    By registering as a farmer, you agree to our <strong>Verified Natural Standards</strong> and will need to provide GPS data for your farm.
                </p>
            </div>
        )}

        {error && <p className="text-red-500 text-sm font-bold">{error}</p>}
        
        <Button className="w-full" size="lg" type="submit" disabled={loading}>
          {loading ? 'Creating Account...' : 'Get Started'}
        </Button>
      </form>

      <div className="mt-8 text-center border-t pt-6">
        <p className="text-gray-600 mb-4">Already have an account?</p>
        <Link to="/login">
          <Button variant="outline" className="w-full">Sign In Instead</Button>
        </Link>
      </div>
    </div>
  );
}

function RoleButton({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string }) {
    return (
        <button
            type="button"
            onClick={onClick}
            className={cn(
                "flex flex-col items-center justify-center gap-2 p-4 rounded-2xl border-2 transition-all",
                active 
                  ? "border-emerald-600 bg-emerald-50 text-emerald-700" 
                  : "border-gray-100 bg-white text-gray-500 hover:border-gray-200"
            )}
        >
            {icon}
            <span className="text-xs font-black uppercase tracking-wider">{label}</span>
        </button>
    )
}

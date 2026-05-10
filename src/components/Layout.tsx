import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, LogOut, Sprout, Recycle, Leaf, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Button } from './Button';

/**
 * Main Layout with Navigation.
 * Provides a consistent header for Farmers and Customers.
 */
export function Layout({ children }: { children: React.ReactNode }) {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      <header className="bg-white border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-emerald-600 rounded-lg flex items-center justify-center">
              <Sprout className="text-white w-6 h-6" />
            </div>
            <span className="text-2xl font-bold text-gray-900 tracking-tight">Raithe-Raju</span>
          </Link>

          <nav className="flex items-center space-x-4">
            <Link to="/waste" className="hidden md:flex items-center gap-1 text-sm font-bold text-emerald-700 hover:text-emerald-900 px-3 py-2">
                <Recycle className="w-4 h-4" />
                Waste Marketplace
            </Link>
            {isAuthenticated ? (
              <>
                <Link to={user?.role === 'FARMER' ? '/farmer' : '/marketplace'}>
                  <Button variant="outline" size="sm">Dashboard</Button>
                </Link>
                {user?.role === 'CUSTOMER' && (
                  <Link to="/cart">
                    <Button variant="outline" size="sm" className="relative p-2">
                      <ShoppingCart className="w-5 h-5" />
                    </Button>
                  </Link>
                )}
                <Button variant="danger" size="sm" onClick={handleLogout} className="p-2">
                  <LogOut className="w-5 h-5" />
                </Button>
              </>
            ) : (
              <Link to="/login">
                <Button size="sm">Sign In / Register</Button>
              </Link>
            )}
          </nav>
        </div>
      </header>

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 py-8">
        {children}
      </main>

      <footer className="bg-white border-t mt-auto py-12">
        <div className="max-w-7xl mx-auto px-4 text-center space-y-6">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Leaf className="w-5 h-5 text-emerald-600" />
            <span className="text-xl font-black text-gray-900 tracking-tighter italic">Direct Roots</span>
          </div>
          <p className="text-sm text-gray-500 max-w-md mx-auto leading-relaxed">
            Nurturing health through naturally-grown, chemical-free harvests delivered directly from local farmers.
          </p>
          <div className="flex justify-center gap-8 pt-4">
            <Link to="/support" className="text-xs font-black text-gray-400 hover:text-emerald-600 transition-colors uppercase tracking-widest">Need Help?</Link>
            <Link to="/support" className="text-xs font-black text-gray-400 hover:text-emerald-600 transition-colors uppercase tracking-widest">Give Feedback</Link>
            <a href="#" className="text-xs font-black text-gray-400 hover:text-emerald-600 transition-colors uppercase tracking-widest">Privacy Policy</a>
          </div>
          <p className="text-[10px] text-gray-300 font-bold uppercase tracking-widest pt-8">© 2026 Roots Agri-Tech Ecosystem. Directly empowering farmers.</p>
        </div>
      </footer>
    </div>
  );
}

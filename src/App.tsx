import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { I18nProvider, useI18n } from './context/I18nContext';
import { Layout } from './components/Layout';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { FarmerDashboard } from './pages/FarmerDashboard';
import { Marketplace } from './pages/Marketplace';
import { CartPage } from './pages/CartPage';
import { WasteMarketplace } from './pages/WasteMarketplace';
import { SupportPage } from './pages/SupportPage';
import { AssistantShell } from './components/AssistantShell';
import { Button } from './components/Button';
import { Leaf, Sparkles, Users, ShieldCheck, MapPin } from 'lucide-react';

/**
 * Route protection to keep Farmer views separate from Customer views.
 */
function ProtectedRoute({ children, allowedRoles }: { children: React.ReactNode, allowedRoles?: string[] }) {
  const { isAuthenticated, user } = useAuth();
  if (!isAuthenticated) return <Navigate to="/login" />;
  if (allowedRoles && !allowedRoles.includes(user?.role || '')) return <Navigate to="/" />;
  return <>{children}</>;
}

function LandingPage() {
  const { t } = useI18n();
  return (
    <div className="space-y-20 py-10">
      <section className="text-center space-y-8 max-w-3xl mx-auto px-4 mt-12">
        <div className="inline-flex items-center space-x-2 bg-emerald-50 text-emerald-700 px-4 py-2 rounded-full text-sm font-black tracking-widest uppercase mb-4 animate-pulse">
          <Leaf className="w-4 h-4" />
          <span>Naturally Grown & Certified</span>
        </div>
        <h1 className="text-6xl md:text-8xl font-black text-gray-900 tracking-tighter leading-[0.9]">
          The Healthiest Way to Eat.
        </h1>
        <p className="text-xl md:text-2xl text-gray-600 font-medium leading-relaxed">
          Discover naturally-grown harvests delivered directly from local farmers. No middle-men, no additives, just pure farm-to-table food.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Button size="xl" variant="primary" className="w-full sm:w-auto shadow-xl hover:shadow-emerald-200" onClick={() => window.location.href='/marketplace'}>
            Explore Harvests
          </Button>
          <Button size="xl" variant="outline" className="w-full sm:w-auto bg-white" onClick={() => window.location.href='/register'}>
            For Farmers
          </Button>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
        <Feature icon={<Leaf className="w-10 h-10 text-emerald-600" />} title="Naturally Grown" desc="100% natural practices. No harmful chemicals, just pure nutrition." />
        <Feature icon={<ShieldCheck className="text-emerald-700 w-10 h-10" />} title="Verified Harvests" desc="Every product is trace-verified to the farm that grew it." />
        <Feature icon={<Sparkles className="text-amber-600 w-10 h-10" />} title="Peak Freshness" desc="Harvested only when you order. Delivered for maximum flavor." />
      </section>
    </div>
  );
}

function Feature({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
  return (
    <div className="space-y-4">
      <div className="w-20 h-20 bg-gray-50 rounded-3xl flex items-center justify-center mx-auto mb-6 transform rotate-3 hover:rotate-0 transition-transform shadow-sm">
        {icon}
      </div>
      <h3 className="text-2xl font-bold text-gray-900">{title}</h3>
      <p className="text-gray-500 text-lg leading-snug">{desc}</p>
    </div>
  );
}

import { PilotAdminDashboard } from './pages/PilotAdminDashboard';
import { ErrorBoundary } from './components/ErrorBoundary';

export default function App() {
  return (
    <ErrorBoundary>
      <I18nProvider>
        <AuthProvider>
          <CartProvider>
            <Router>
              <Layout>
                <Routes>
                  <Route path="/" element={<LandingPage />} />
                  <Route path="/login" element={<LoginPage />} />
                  <Route path="/register" element={<RegisterPage />} />
                  
                  <Route path="/marketplace" element={<Marketplace />} />
                  <Route path="/cart" element={<CartPage />} />
                  <Route path="/waste" element={<WasteMarketplace />} />
                  <Route path="/support" element={<SupportPage />} />
                  
                  <Route path="/admin" element={<PilotAdminDashboard />} />
                  
                  <Route path="/farmer" element={
                    <ProtectedRoute allowedRoles={['FARMER']}>
                      <FarmerDashboard />
                    </ProtectedRoute>
                  } />
                  
                  <Route path="*" element={<Navigate to="/" />} />
                </Routes>
              </Layout>
              <AssistantShell />
            </Router>
          </CartProvider>
        </AuthProvider>
      </I18nProvider>
    </ErrorBoundary>
  );
}

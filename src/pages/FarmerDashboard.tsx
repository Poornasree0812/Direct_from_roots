import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Plus, Package, TrendingUp, CheckCircle, Wallet, History, MapPin, Navigation, Sparkles, Sprout as SproutIcon, ArrowUpRight, Leaf, Activity, ShieldCheck } from 'lucide-react';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { useAuth } from '../context/AuthContext';
import { cn } from '../lib/utils';
import { useGeoLocation } from '../hooks/useGeoLocation';
import { SustainabilityDashboard } from '../components/SustainabilityDashboard';

/**
 * Farmer Dashboard.
 * Focuses on listing products, seeing sales summary, and support fund status.
 */
export function FarmerDashboard() {
  const { user } = useAuth();
  const { location, detectLocation, loading: locLoading } = useGeoLocation();
  const [products, setProducts] = useState<any[]>([]);
  const [ledger, setLedger] = useState<any>(null);
  const [insights, setInsights] = useState<any[]>([]);
  const [susStats, setSusStats] = useState<any>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [newProduct, setNewProduct] = useState({
    name: '',
    price: '',
    unit: 'kg',
    quantity: '',
    radius: '10'
  });

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await axios.get('/api/farmer/profile');
        if (res.data) {
           // If farmer profile exists, detect location if not already set
           if (res.data.latitude && res.data.longitude) {
             // Location already on server
           }
        }
      } catch (err) {
        console.error('Profile fetch failed');
      }
    };
    const fetchProducts = async () => {
      try {
        const res = await axios.get('/api/farmer/products');
        setProducts(res.data);
      } catch (err) {
        console.error('Products fetch failed');
      }
    };
    const fetchLedger = async () => {
       try {
         const res = await axios.get('/api/support-ledger');
         setLedger(res.data);
       } catch (err) {
         console.error('Ledger fetch failed');
       }
    };
    const fetchInsights = async () => {
      try {
        const res = await axios.get('/api/ai/farmer-insights');
        setInsights(res.data);
      } catch (err) {
        console.error('AI Insights fetch failed');
      }
    };
    const fetchSus = async () => {
       try {
         const res = await axios.get('/api/impact/stats');
         setSusStats(res.data);
       } catch (err) {
         console.error('Impact stats failed');
       }
    };
    fetchProfile();
    fetchProducts();
    fetchLedger();
    fetchInsights();
    fetchSus();
  }, []);

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const resp = await axios.post('/api/farmer/products', {
        name: newProduct.name,
        pricePerUnit: newProduct.price,
        unit: newProduct.unit,
        stockQuantity: newProduct.quantity,
        deliveryRadiusKm: newProduct.radius,
        category: 'Grains' // Default for now
      });
      setProducts([...products, resp.data]);
      setIsAdding(false);
      setNewProduct({ name: '', price: '', unit: 'kg', quantity: '', radius: '10' });
    } catch (err) {
      alert('Failed to add product');
    }
  };

  const steps = [
    { id: 1, label: 'Set Farm Location', done: !!location, icon: <MapPin className="w-4 h-4" /> },
    { id: 2, label: 'Identity Verification', done: false, icon: <ShieldCheck className="w-4 h-4" />, action: () => alert('Identity verification flow started. Please upload your Aadhar/Farm ID.') },
    { id: 3, label: 'List First Product', done: products.length > 0, icon: <Plus className="w-4 h-4" /> },
    { id: 4, label: 'Explore AI Insights', done: insights.length > 0, icon: <Sparkles className="w-4 h-4" /> }
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-black text-gray-900 tracking-tighter">My Farm Operations</h1>
            <span className="flex items-center gap-1 bg-blue-50 text-blue-700 text-[10px] font-black px-2 py-0.5 rounded-full border border-blue-100 uppercase tracking-widest">
              <ShieldCheck className="w-3 h-3" />
              Pilot Member
            </span>
          </div>
          <p className="text-gray-500 font-medium tracking-tight">Direct Roots Stage 1: Verified Partner Dashboard</p>
        </div>
        <Button size="lg" onClick={() => setIsAdding(!isAdding)} className="shadow-lg hover:shadow-emerald-200">
          <Plus className="w-5 h-5 mr-2" />
          List New Produce
        </Button>
      </div>

      {(products.length === 0 || !location) && (
          <div className="bg-amber-50 border-2 border-amber-200 p-6 rounded-3xl space-y-4">
              <h3 className="text-lg font-black text-amber-900 flex items-center gap-2">
                  <Activity className="w-5 h-5" />
                  Pilot Onboarding Checklist
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {steps.map(step => (
                      <div 
                        key={step.id} 
                        onClick={step.action}
                        className={cn(
                          "p-3 rounded-2xl border flex items-center gap-3 transition-all",
                          step.action ? "cursor-pointer hover:border-amber-400" : "",
                          step.done ? "bg-emerald-100 border-emerald-200 text-emerald-800" : "bg-white border-amber-200 text-amber-900"
                      )}>
                          <div className={cn(
                              "w-8 h-8 rounded-full flex items-center justify-center",
                              step.done ? "bg-emerald-600 text-white" : "bg-amber-100 text-amber-600"
                          )}>
                              {step.done ? <CheckCircle className="w-4 h-4" /> : step.icon}
                          </div>
                          <span className="text-xs font-bold">{step.label}</span>
                      </div>
                  ))}
              </div>
          </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard icon={<TrendingUp className="text-emerald-500" />} label="Total Sales" value="₹12,450" />
        <StatCard icon={<Package className="text-blue-500" />} label="Active Listings" value={products.length.toString()} />
        <StatCard icon={<CheckCircle className="text-amber-500" />} label="Orders Pending" value="3" />
        <StatCard icon={<Wallet className="text-purple-500" />} label="Support Fund" value={ledger ? `₹${ledger.balance}` : '₹0'} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
            <div className="bg-white p-6 rounded-2xl border shadow-sm flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <div className="p-3 bg-emerald-50 rounded-xl">
                        <MapPin className="w-6 h-6 text-emerald-600" />
                    </div>
                    <div>
                        <h3 className="font-bold text-gray-900">Farm Location</h3>
                        <p className="text-sm text-gray-500">
                            {location 
                                ? `${location.lat.toFixed(4)}, ${location.lng.toFixed(4)}` 
                                : "Not set - Market visibility limited"}
                        </p>
                    </div>
                </div>
                <Button 
                    variant={location ? "secondary" : "primary"} 
                    size="sm"
                    onClick={detectLocation}
                    disabled={locLoading}
                >
                    {locLoading ? "Detecting..." : (location ? "Update Location" : "Set to Current")}
                </Button>
            </div>

            {isAdding && (
              <div className="bg-emerald-50 p-6 rounded-2xl border-2 border-emerald-200">
                <h2 className="text-xl font-bold mb-4">Post a New Product</h2>
                <form onSubmit={handleAddProduct} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Input label="What are you selling?" placeholder="e.g. Rice, Tomatoes" value={newProduct.name} onChange={e => setNewProduct({...newProduct, name: e.target.value})} required />
                  <div className="flex gap-4">
                      <Input label="Price (₹)" type="number" placeholder="0.00" value={newProduct.price} onChange={e => setNewProduct({...newProduct, price: e.target.value})} required />
                      <Input label="Unit" placeholder="kg / box" value={newProduct.unit} onChange={e => setNewProduct({...newProduct, unit: e.target.value})} required />
                  </div>
                  <Input label="Quantity Available" type="number" value={newProduct.quantity} onChange={e => setNewProduct({...newProduct, quantity: e.target.value})} required />
                  <Input label="Delivery Radius (km)" type="number" value={newProduct.radius} onChange={e => setNewProduct({...newProduct, radius: e.target.value})} required />
                  
                  <div className="md:col-span-2 flex justify-end gap-4 pt-4">
                    <Button variant="outline" type="button" onClick={() => setIsAdding(false)}>Cancel</Button>
                    <Button type="submit">Publish Listing</Button>
                  </div>
                </form>
              </div>
            )}

            <div className="bg-white rounded-2xl border shadow-sm overflow-hidden">
                <div className="p-6 border-b">
                <h2 className="text-xl font-bold">Your Products</h2>
                </div>
                <div className="divide-y text-sm">
                {products.length === 0 ? (
                    <div className="p-10 text-center text-gray-500">
                    No products listed yet. Start by adding one!
                    </div>
                ) : (
                    products.map(p => (
                    <div key={p.id} className="p-4 flex items-center justify-between">
                        <div>
                        <h3 className="font-semibold">{p.name}</h3>
                        <p className="text-gray-500">₹{p.pricePerUnit} per {p.unit} • {p.stockQuantity} {p.unit} in stock</p>
                        </div>
                        <Button variant="outline" size="sm">Edit</Button>
                    </div>
                    ))
                )}
                </div>
            </div>
        </div>

        <div className="space-y-6">
            <div className="bg-white rounded-2xl border shadow-sm overflow-hidden">
                <div className="p-6 border-b flex items-center justify-between">
                    <h2 className="text-lg font-bold flex items-center gap-2">
                        <History className="w-5 h-5 text-gray-400" />
                        Support Ledger
                    </h2>
                </div>
                <div className="p-4 space-y-4">
                    {ledger?.recentTransfers.map((t: any) => (
                        <div key={t.id} className="flex justify-between items-start border-b pb-3 last:border-0">
                            <div>
                                <p className="text-xs font-bold text-gray-400 uppercase">{t.type}</p>
                                <p className="text-sm font-medium">{t.reason}</p>
                            </div>
                            <span className={cn(
                                "font-bold text-sm",
                                t.amount > 100 ? "text-emerald-600" : "text-gray-600"
                            )}>₹{t.amount}</span>
                        </div>
                    ))}
                </div>
            </div>

            <div className="bg-emerald-600 text-white p-6 rounded-3xl shadow-xl space-y-4">
                <h3 className="text-xl font-bold leading-tight">Need Support?</h3>
                <p className="text-emerald-100 text-sm">Facing crop damage or loss? Apply for a claim from the Support Fund here.</p>
                <Button variant="outline" className="w-full bg-white text-emerald-700 border-white hover:bg-emerald-50">
                    File Claim Request
                </Button>
            </div>

            {susStats && (
                <SustainabilityDashboard stats={susStats} title="Farm Eco-Impact" />
            )}

            <div className="bg-white rounded-2xl border shadow-sm overflow-hidden">
                <div className="p-6 border-b flex items-center justify-between">
                    <h2 className="text-lg font-bold flex items-center gap-2">
                        <Sparkles className="w-5 h-5 text-amber-500" />
                        Smart Insights
                    </h2>
                </div>
                <div className="p-4 space-y-4">
                    {insights.map((insight: any) => (
                        <div key={insight.id} className="p-3 bg-gray-50 rounded-xl border border-gray-100 space-y-2">
                             <div className="flex items-center justify-between">
                                <span className="text-[10px] font-black uppercase tracking-wider text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                                    {insight.type}
                                </span>
                                <span className="text-xs font-bold text-gray-400">Score: {insight.score}%</span>
                             </div>
                             <h4 className="font-bold text-gray-900 text-sm">{insight.title}</h4>
                             <p className="text-xs text-gray-500 leading-relaxed">{insight.description}</p>
                             <button className="text-xs font-bold text-emerald-600 flex items-center hover:underline">
                                Action Plan <ArrowUpRight className="w-3 h-3 ml-1" />
                             </button>
                        </div>
                    ))}
                    {insights.length === 0 && (
                         <div className="text-center py-4">
                            <p className="text-sm text-gray-400">Loading intelligence...</p>
                         </div>
                    )}
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon, label, value }: { icon: React.ReactNode, label: string, value: string }) {
  return (
    <div className="bg-white p-6 rounded-2xl border shadow-sm flex items-center space-x-4">
      <div className="p-3 bg-gray-50 rounded-xl">{icon}</div>
      <div>
        <p className="text-sm font-medium text-gray-500">{label}</p>
        <p className="text-2xl font-bold text-gray-900">{value}</p>
      </div>
    </div>
  );
}

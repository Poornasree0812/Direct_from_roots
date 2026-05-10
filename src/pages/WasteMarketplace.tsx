import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Recycle, Trash2, Sprout, Leaf, ArrowRight, Factory } from 'lucide-react';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { cn } from '../lib/utils';
import { useAuth } from '../context/AuthContext';

/**
 * Waste Marketplace.
 * Allows farmers to list residue and businesses to source it.
 */
export function WasteMarketplace() {
  const [listings, setListings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    const fetchWaste = async () => {
      try {
        const res = await axios.get('/api/waste');
        setListings(res.data);
      } catch (err) {
        console.error('Waste fetch failed');
      } finally {
        setLoading(false);
      }
    };
    fetchWaste();
  }, []);

  return (
    <div className="space-y-10">
      <div className="bg-emerald-900 text-white rounded-3xl p-10 relative overflow-hidden">
        <div className="relative z-10 space-y-4 max-w-2xl">
          <div className="inline-flex items-center gap-2 bg-emerald-800/50 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
            <Recycle className="w-4 h-4" />
            Waste-to-Value Ecosystem
          </div>
          <h1 className="text-4xl md:text-5xl font-black tracking-tighter">Turn Residue into Resources.</h1>
          <p className="text-emerald-100 text-lg">Connecting farmers with bio-energy and composting partners to eliminate agricultural waste.</p>
          {user?.role === 'FARMER' && (
            <Button size="lg" className="bg-white text-emerald-900 hover:bg-emerald-50" onClick={() => setShowForm(!showForm)}>
              List My Waste
            </Button>
          )}
        </div>
        <Sprout className="absolute -bottom-10 -right-10 w-64 h-64 text-emerald-800/30 rotate-12" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {loading ? (
             <p>Loading ecosystem data...</p>
        ) : (
            listings.map(item => (
                <div key={item.id} className="bg-white rounded-3xl border-2 border-gray-100 p-8 space-y-6 hover:border-emerald-500 transition-all flex flex-col">
                    <div className="flex items-center justify-between">
                        <span className="text-[10px] font-black bg-gray-100 px-2 py-1 rounded-full uppercase tracking-widest text-gray-500">
                            {item.category.replace('_', ' ')}
                        </span>
                        <div className="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center">
                            <Factory className="w-5 h-5 text-emerald-600" />
                        </div>
                    </div>
                    <div>
                        <h3 className="text-2xl font-bold text-gray-900">{item.title}</h3>
                        <p className="text-emerald-700 font-bold text-lg">{item.quantity}</p>
                    </div>
                    <p className="text-gray-500 text-sm leading-relaxed flex-1">{item.description}</p>
                    <div className="flex items-center justify-between pt-4 border-t border-dashed">
                        <span className="text-xs font-medium text-gray-400">By {item.farmer}</span>
                        <Button variant="outline" size="sm" className="gap-2">
                            Enquire <ArrowRight className="w-4 h-4" />
                        </Button>
                    </div>
                </div>
            ))
        )}
      </div>

      <div className="bg-gray-900 text-white p-12 rounded-3xl text-center space-y-6">
          <Trash2 className="w-12 h-12 text-emerald-500 mx-auto" />
          <h2 className="text-3xl font-bold">Partner with Bio-Energy Hubs</h2>
          <p className="max-w-xl mx-auto text-gray-400">We are integrating with regional waste-to-energy projects. Farmers listing waste here get priority pick-ups and compensation.</p>
          <div className="flex flex-wrap items-center justify-center gap-8 pt-4 grayscale opacity-50">
               <span className="font-bold tracking-tighter text-xl">BIO-POWER®</span>
               <span className="font-bold tracking-tighter text-xl">ECO-COMPOST™</span>
               <span className="font-bold tracking-tighter text-xl">AGRI-FUEL</span>
          </div>
      </div>
    </div>
  );
}

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Search, Filter, ShoppingBag, Plus, ShoppingCart, MapPin, Navigation, Sparkles, Leaf, Star, ShieldCheck, Users } from 'lucide-react';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import { useGeoLocation } from '../hooks/useGeoLocation';
import { cn } from '../lib/utils';
import { calculateSustainabilityScore } from '../lib/aiIntelligence';

/**
 * Marketplace for Customers.
 * Easy browsing and searching of fresh farm produce.
 */
export function Marketplace() {
  const [products, setProducts] = useState<any[]>([]);
  const [seasonalPicks, setSeasonalPicks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const { totalItems } = useCart();
  const navigate = useNavigate();
  const { location, detectLocation, loading: locLoading } = useGeoLocation();

  useEffect(() => {
    // Auto-detect location for smart product discovery
    if (!location) {
      detectLocation();
    }
  }, []);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const url = location 
          ? `/api/products?lat=${location.lat}&lng=${location.lng}` 
          : '/api/products';
        const res = await axios.get(url);
        setProducts(res.data);
      } catch (err) {
        console.error('Failed to fetch products');
      } finally {
        setLoading(false);
      }
    };
    const fetchSeasonal = async () => {
      try {
        const res = await axios.get('/api/ai/customer-picks');
        setSeasonalPicks(res.data);
      } catch (err) {
        console.error('Failed to fetch seasonal picks');
      }
    };
    fetchProducts();
    fetchSeasonal();
  }, [location]);

  const filteredProducts = products
    .filter(p => 
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => (parseFloat(a.distance || '0') - parseFloat(b.distance || '0')));

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-emerald-700">
           <Leaf className="w-5 h-5" />
           <span className="text-[10px] font-black uppercase tracking-widest">Pilot Stage 1: Verified Natural Harvests</span>
        </div>
        <h1 className="text-4xl font-black text-gray-900 tracking-tighter">Fresh Harvests</h1>
        <p className="text-gray-500 font-medium">Directly from farmers who respect the soil. Pure. Transparent. Traceable.</p>
      </div>

      {seasonalPicks.length > 0 && (
          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
              {seasonalPicks.map((pick: any) => (
                  <div key={pick.id} className="min-w-[280px] bg-amber-50 p-4 rounded-2xl border border-amber-100 flex items-start gap-3">
                      <span className="text-2xl">{pick.icon}</span>
                      <div>
                          <h4 className="text-sm font-bold text-amber-900">{pick.title}</h4>
                          <p className="text-xs text-amber-700 leading-tight">{pick.description}</p>
                      </div>
                  </div>
              ))}
          </div>
      )}

      <div className="flex flex-col md:flex-row gap-4 items-stretch">
        <div className="relative flex-1">
          <Input 
            placeholder="Search fresh harvest... (Ghee, Tomatoes, Rice)" 
            className="pl-14 h-16 shadow-lg border-emerald-100"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 w-6 h-6" />
        </div>
        <div className="hidden md:flex items-center gap-3 px-6 bg-white border border-gray-100 rounded-2xl shadow-sm">
           <div className="flex -space-x-2">
             {[1,2,3].map(i => (
               <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-gray-200 flex items-center justify-center overflow-hidden">
                 <Users className="w-4 h-4 text-gray-400" />
               </div>
             ))}
           </div>
           <p className="text-xs font-bold text-gray-500 whitespace-nowrap">
             <span className="text-emerald-600">12+ Local Farms</span> delivering to you
           </p>
        </div>
      </div>

      <div className="flex items-center space-x-4 overflow-x-auto pb-2 scrollbar-hide">
        {['All', 'Vegetables', 'Fruits', 'Grains', 'Dairy', 'Eco-friendly'].map(cat => (
          <button key={cat} className="px-6 py-2 rounded-full border-2 border-emerald-100 bg-white text-emerald-800 font-semibold whitespace-nowrap hover:bg-emerald-50 transition-colors">
            {cat}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-pulse">
          {[1,2,3].map(i => <div key={i} className="h-64 bg-gray-200 rounded-2xl" />)}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map(p => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}

      {totalItems > 0 && (
          <div className="fixed bottom-32 right-6 lg:right-10 animate-bounce">
              <Button size="xl" className="rounded-full shadow-2xl flex items-center gap-3 pr-10" onClick={() => navigate('/cart')}>
                  <div className="bg-white text-emerald-700 w-10 h-10 rounded-full flex items-center justify-center font-black">
                      {totalItems}
                  </div>
                  View Basket
                  <ShoppingCart className="w-6 h-6" />
              </Button>
          </div>
      )}
    </div>
  );
}

interface ProductCardProps {
  product: any;
  key?: any;
}

function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);
  const sScore = product.distance ? calculateSustainabilityScore(parseFloat(product.distance)) : null;

  const handleAdd = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="group bg-white rounded-3xl border-2 border-gray-100 hover:border-emerald-500 transition-all overflow-hidden flex flex-col h-full shadow-sm hover:shadow-xl">
        <div className="aspect-[4/3] bg-gray-100 relative overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center text-gray-400">
            <ShoppingBag className="w-16 h-16 opacity-10" />
          </div>
          <div className="absolute top-4 left-4 flex flex-wrap gap-2">
            <div className="bg-emerald-600 text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider">
              {product.category}
            </div>
            {sScore && sScore > 90 && (
                <div className="bg-emerald-50 text-emerald-700 text-[10px] font-bold px-2 py-1 rounded-full flex items-center border border-emerald-200">
                    <Leaf className="w-3 h-3 mr-1" />
                    Ultra Local
                </div>
            )}
            {product.isVerified && (
                <div className="bg-emerald-700 text-white text-[10px] font-black px-2.5 py-1 rounded-full flex items-center shadow-lg uppercase tracking-tighter">
                    <Leaf className="w-3 h-3 mr-1" />
                    Naturally Grown
                </div>
            )}
            <div className="bg-white/90 backdrop-blur-sm text-emerald-900 text-[10px] font-black px-2.5 py-1 rounded-full flex items-center border border-emerald-100 shadow-sm uppercase">
                <ShieldCheck className="w-3 h-3 mr-1 text-emerald-600" />
                Verified Origin
            </div>
          </div>
        </div>
      <div className="p-6 flex-1 flex flex-col space-y-4">
        <div>
          <div className="flex items-center justify-between">
            <h3 className="text-2xl font-bold text-gray-900 group-hover:text-emerald-700 transition-colors capitalize">
                {product.name}
            </h3>
            {product.distance && (
                <span className="flex items-center text-gray-400 font-bold text-[10px] bg-gray-50 px-2 py-1 rounded uppercase">
                    <Navigation className="w-3 h-3 mr-1" />
                    {product.distance}km
                </span>
            )}
          </div>
          <div className="flex items-center gap-2 mt-1">
            <p className="text-gray-400 text-xs font-medium">Verified Producer: {product.farmer}</p>
            {product.rating && (
                <div className="flex items-center gap-1 bg-amber-50 px-1.5 py-0.5 rounded border border-amber-100">
                   <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                   <span className="text-[10px] font-bold text-amber-700">{product.rating}</span>
                   <span className="text-[10px] text-amber-400">({product.reviews})</span>
                </div>
            )}
          </div>
        </div>
        
        <div className="flex items-baseline space-x-1">
          <span className="text-3xl font-black text-gray-900 tracking-tighter">₹{product.price}</span>
          <span className="text-gray-500 font-medium"> / {product.unit}</span>
        </div>

        <div className="pt-2 flex flex-col gap-2">
            {!product.isEligible && (
                <div className="text-xs text-red-600 font-bold bg-red-50 p-2 rounded-lg border border-red-100 italic">
                    Too far for delivery ({product.radius}km limit)
                </div>
            )}
            <div className="flex items-center text-xs text-blue-600 font-semibold bg-blue-50 px-3 py-1.5 rounded-lg w-fit">
               + ₹2.00 Farmer Support Fee
            </div>
            <Button 
              className="w-full" 
              size="lg" 
              onClick={handleAdd} 
              variant={added ? 'secondary' : 'primary'}
              disabled={!product.isEligible}
            >
                {added ? 'Added to Basket!' : <><Plus className="w-5 h-5 mr-2" /> Add to Basket</>}
            </Button>
        </div>
      </div>
    </div>
  );
}

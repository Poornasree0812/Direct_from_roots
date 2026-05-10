import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { BarChart3, Users, IndianRupee, Truck, Store, ArrowUpRight, ShieldCheck, Activity } from 'lucide-react';
import { Button } from '../components/Button';

export function PilotAdminDashboard() {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await axios.get('/api/admin/pilot-stats');
        setStats(res.data);
      } catch (err) {
        console.error('Failed to fetch pilot stats');
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) return <div className="p-10 text-center font-bold">Loading Pilot Data...</div>;

  return (
    <div className="space-y-10 py-6">
      <div className="flex items-center justify-between">
        <div>
           <h1 className="text-4xl font-black text-gray-900 tracking-tighter italic">Pilot Command Center</h1>
           <p className="text-gray-500 font-medium tracking-tight">Real-time operational monitoring for Direct Roots Stage 1 Rollout.</p>
        </div>
        <div className="flex items-center gap-2 bg-emerald-50 px-4 py-2 rounded-full border border-emerald-100">
           <Activity className="w-4 h-4 text-emerald-600 animate-pulse" />
           <span className="text-xs font-black text-emerald-700 uppercase tracking-widest">System Healthy</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          icon={<Users className="text-blue-600" />} 
          label="Onboarded Farmers" 
          value={stats.activeFarmers} 
          trend="+2 this week"
        />
        <StatCard 
          icon={<ShieldCheck className="text-emerald-600" />} 
          label="Pending Verification" 
          value={stats.pendingVerifications} 
          trend="Action Required"
        />
        <StatCard 
          icon={<IndianRupee className="text-amber-600" />} 
          label="Gross Revenue" 
          value={`₹${stats.revenueInr.toLocaleString()}`} 
          trend="₹1,200 avg order"
        />
        <StatCard 
          icon={<Activity className="text-purple-600" />} 
          label="System Health" 
          value={stats.serviceUptime} 
          trend="Uptime OK"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white rounded-3xl border shadow-sm overflow-hidden">
           <div className="p-6 border-b flex items-center justify-between">
              <h3 className="font-bold text-gray-900 flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-emerald-600" />
                Performance Overview
              </h3>
              <Button size="sm" variant="outline">Weekly Report</Button>
           </div>
           <div className="p-8">
              <div className="space-y-6">
                 {stats.topProducts.map((product: string, i: number) => (
                    <div key={i} className="flex items-center justify-between border-b border-dashed pb-4 last:border-0 last:pb-0">
                       <div className="flex items-center gap-4">
                          <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center font-bold text-gray-400">#{i+1}</div>
                          <span className="font-bold text-gray-700">{product}</span>
                       </div>
                       <div className="flex items-center gap-6">
                          <span className="text-sm font-black text-gray-900">Moving Fast</span>
                          <ArrowUpRight className="w-4 h-4 text-emerald-500" />
                       </div>
                    </div>
                 ))}
              </div>
           </div>
        </div>

        <div className="bg-emerald-900 text-white rounded-3xl p-8 space-y-6">
           <div className="flex items-center gap-3">
              <ShieldCheck className="w-8 h-8 text-emerald-400" />
              <h3 className="text-xl font-bold">Trust Ledger</h3>
           </div>
           <p className="text-emerald-100 text-sm leading-relaxed">
             The Farmer Support Fund has accumulated **₹{stats.supportFundInr}** from 156 transactions. 
             This is ready for disaster-relief distribution.
           </p>
           <div className="pt-4 border-t border-emerald-800">
              <Button className="w-full bg-white text-emerald-900 hover:bg-emerald-50">Manage Disbursements</Button>
           </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon, label, value, trend }: { icon: React.ReactNode, label: string, value: string | number, trend: string }) {
  return (
    <div className="bg-white p-6 rounded-3xl border shadow-sm space-y-3 hover:shadow-md transition-shadow">
      <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center">
        {icon}
      </div>
      <div>
        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{label}</p>
        <p className="text-3xl font-black text-gray-900 tracking-tighter">{value}</p>
      </div>
      <div className="flex items-center gap-2">
         <p className="text-[10px] font-black text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded uppercase tracking-wider">{trend}</p>
         <span className="text-[10px] font-bold text-gray-400">vs Last Month</span>
      </div>
    </div>
  );
}

import React from 'react';
import { Leaf, Globe, Wind, Droplets, TrendingUp } from 'lucide-react';
import { cn } from '../lib/utils';

interface SustainabilityStats {
  carbonSavedKg: number;
  waterSavedLitres: number;
  organicContributionPercentage: number;
  totalFarmers?: number;
  totalOrdersProcessed?: number;
}

/**
 * Sustainability Dashboard Component.
 * Visualizes the eco-impact of the user or farm.
 */
export function SustainabilityDashboard({ stats, title = "Environmental Impact" }: { stats: SustainabilityStats, title?: string }) {
  return (
    <div className="bg-white rounded-3xl border-2 border-emerald-50 p-8 space-y-8 shadow-sm">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold flex items-center gap-3">
            <Leaf className="text-emerald-600 w-7 h-7" />
            {title}
        </h2>
        <span className="px-3 py-1 bg-emerald-600 text-white text-[10px] font-black rounded-full uppercase tracking-widest">
            Live Analytics
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <MetricCard 
          icon={<Wind className="text-blue-500" />} 
          label="Carbon Offset" 
          value={`${stats.carbonSavedKg.toFixed(1)} Kg`} 
          sub="CO2 production avoided" 
        />
        <MetricCard 
          icon={<Droplets className="text-emerald-500" />} 
          label="Water Saved" 
          value={`${stats.waterSavedLitres.toFixed(0)} L`} 
          sub="Sustainable irrigation adoption" 
        />
        <MetricCard 
          icon={<Globe className="text-cyan-500" />} 
          label="Natural Standard" 
          value={`${stats.organicContributionPercentage}%`} 
          sub="Verified organic practices" 
        />
        <MetricCard 
          icon={<TrendingUp className="text-amber-500" />} 
          label="Pilot Reach" 
          value={`${stats.totalFarmers || 0}`} 
          sub="Active verified farmer base" 
        />
      </div>

      <div className="bg-emerald-50 p-6 rounded-2xl border border-emerald-100 flex items-center gap-4">
          <div className="flex-1">
              <p className="text-sm font-bold text-emerald-900">Your Planet Contribution</p>
              <p className="text-xs text-emerald-700">By choosing local and organic, you have contributed to saving approximately 4 trees worth of carbon capture this year.</p>
          </div>
          <div className="w-16 h-16 bg-emerald-600 rounded-full flex items-center justify-center text-white font-black text-xs text-center">
              Target 92%
          </div>
      </div>
    </div>
  );
}

function MetricCard({ icon, label, value, sub }: { icon: React.ReactNode, label: string, value: string, sub: string }) {
  return (
    <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100 space-y-1">
      <div className="flex items-center gap-2 mb-2">
        {icon}
        <span className="text-xs font-bold text-gray-500 uppercase tracking-tighter">{label}</span>
      </div>
      <p className="text-2xl font-black text-gray-900">{value}</p>
      <p className="text-[10px] font-medium text-gray-400">{sub}</p>
    </div>
  );
}

"use client";

import { 
  DollarSign, 
  ShoppingCart, 
  Users, 
  Activity,
  ArrowUpRight,
  MoreHorizontal
} from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Mon', revenue: 4000 },
  { name: 'Tue', revenue: 3000 },
  { name: 'Wed', revenue: 2000 },
  { name: 'Thu', revenue: 2780 },
  { name: 'Fri', revenue: 1890 },
  { name: 'Sat', revenue: 2390 },
  { name: 'Sun', revenue: 3490 },
];

export default function AdminDashboardPage() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-[var(--color-text-primary)]">Command Center</h1>
        <p className="text-[var(--color-text-secondary)] mt-2">
          Monitor your platform's performance and recent activities.
        </p>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        
        <div className="p-6 rounded-2xl bg-[var(--color-bg-tertiary)] border border-[var(--color-border-subtle)]">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-[var(--color-text-secondary)]">Total Revenue</h3>
            <div className="p-2 rounded-lg bg-[var(--color-brand-green-glow)] text-[var(--color-brand-green)]">
              <DollarSign className="w-5 h-5" />
            </div>
          </div>
          <div className="text-3xl font-bold text-[var(--color-text-primary)] mb-1">Rp 12.5M</div>
          <div className="flex items-center text-xs font-medium text-[var(--color-success)]">
            <ArrowUpRight className="w-3 h-3 mr-1" />
            +14% from last month
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-[var(--color-bg-tertiary)] border border-[var(--color-border-subtle)]">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-[var(--color-text-secondary)]">Sales Today</h3>
            <div className="p-2 rounded-lg bg-[var(--color-brand-green-glow)] text-[var(--color-brand-green)]">
              <ShoppingCart className="w-5 h-5" />
            </div>
          </div>
          <div className="text-3xl font-bold text-[var(--color-text-primary)] mb-1">+4</div>
          <div className="flex items-center text-xs font-medium text-[var(--color-text-muted)]">
            Last purchase 2h ago
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-[var(--color-bg-tertiary)] border border-[var(--color-border-subtle)]">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-[var(--color-text-secondary)]">New Leads</h3>
            <div className="p-2 rounded-lg bg-[var(--color-brand-green-glow)] text-[var(--color-brand-green)]">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <div className="text-3xl font-bold text-[var(--color-text-primary)] mb-1">12</div>
          <div className="flex items-center text-xs font-medium text-[var(--color-success)]">
            <ArrowUpRight className="w-3 h-3 mr-1" />
            +2 pending response
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-[var(--color-bg-tertiary)] border border-[var(--color-border-subtle)]">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-[var(--color-text-secondary)]">System Health</h3>
            <div className="p-2 rounded-lg bg-[var(--color-brand-green-glow)] text-[var(--color-brand-green)]">
              <Activity className="w-5 h-5" />
            </div>
          </div>
          <div className="text-3xl font-bold text-[var(--color-text-primary)] mb-1">99.9%</div>
          <div className="flex items-center text-xs font-medium text-[var(--color-success)]">
            All services operational
          </div>
        </div>

      </div>

      {/* Chart & Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Revenue Chart */}
        <div className="lg:col-span-2 p-6 rounded-2xl bg-[var(--color-bg-tertiary)] border border-[var(--color-border-subtle)]">
          <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-6">Revenue Overview</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border-subtle)" vertical={false} />
                <XAxis 
                  dataKey="name" 
                  stroke="var(--color-text-muted)" 
                  fontSize={12} 
                  tickLine={false} 
                  axisLine={false} 
                />
                <YAxis 
                  stroke="var(--color-text-muted)" 
                  fontSize={12} 
                  tickLine={false} 
                  axisLine={false} 
                  tickFormatter={(value) => `Rp${value / 1000}k`}
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'var(--color-bg-elevated)', borderColor: 'var(--color-border-hover)' }}
                  itemStyle={{ color: 'var(--color-brand-green)' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="revenue" 
                  stroke="var(--color-brand-green)" 
                  strokeWidth={3} 
                  dot={{ r: 4, fill: 'var(--color-bg-primary)', strokeWidth: 2 }} 
                  activeDot={{ r: 6, fill: 'var(--color-brand-green)', stroke: 'var(--color-bg-primary)' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Activity Table */}
        <div className="lg:col-span-1 p-6 rounded-2xl bg-[var(--color-bg-tertiary)] border border-[var(--color-border-subtle)] overflow-hidden flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-[var(--color-text-primary)]">Recent Activity</h3>
            <button className="text-[var(--color-text-muted)] hover:text-[var(--color-brand-green)] transition-colors">
              <MoreHorizontal className="w-5 h-5" />
            </button>
          </div>
          
          <div className="flex-1 overflow-y-auto pr-2 space-y-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="flex items-start gap-4">
                <div className={`w-2 h-2 mt-2 rounded-full ${i % 2 === 0 ? 'bg-[var(--color-brand-green)]' : 'bg-blue-500'}`} />
                <div>
                  <p className="text-sm font-medium text-[var(--color-text-primary)]">
                    {i % 2 === 0 ? 'New Purchase: HRIS System' : 'New Lead: Custom Project'}
                  </p>
                  <p className="text-xs text-[var(--color-text-muted)] mt-1">
                    {i * 15} minutes ago
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}

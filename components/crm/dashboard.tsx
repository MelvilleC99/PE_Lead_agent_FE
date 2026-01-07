'use client';

import { Calendar, Home as HomeIcon, Users, Building2, TrendingUp, ChevronRight, AlertCircle } from 'lucide-react';

interface DashboardProps {
  onNavigateToMandateLeads?: () => void;
  onNavigateToSalesLeads?: () => void;
}

export default function Dashboard({ onNavigateToMandateLeads, onNavigateToSalesLeads }: DashboardProps) {
  // Format today's date
  const today = new Date();
  const dateString = today.toLocaleDateString('en-ZA', { 
    weekday: 'long', 
    day: 'numeric', 
    month: 'long' 
  });

  // Stock level status
  const stockLevel = 'ok'; // 'high' | 'ok' | 'low'
  const stockConfig = {
    high: { label: 'High', color: 'bg-emerald-500', textColor: 'text-emerald-700', bgColor: 'bg-emerald-50' },
    ok: { label: 'OK', color: 'bg-amber-500', textColor: 'text-amber-700', bgColor: 'bg-amber-50' },
    low: { label: 'Low', color: 'bg-red-500', textColor: 'text-red-700', bgColor: 'bg-red-50' },
  };
  const stock = stockConfig[stockLevel];

  // This week data
  const thisWeek = [
    { label: 'Viewings', count: 2, icon: Calendar },
    { label: 'Open House', count: 1, icon: HomeIcon },
    { label: 'Follow-ups', count: 5, icon: Users },
    { label: 'Leads', count: 3, icon: AlertCircle, urgent: true },
  ];

  return (
    <div className="p-4 pb-24">
      {/* Date Header */}
      <div className="mb-6">
        <p className="text-lg font-medium">{dateString}</p>
      </div>

      {/* Top Stats Cards */}
      <div className="space-y-3 mb-6">
        {/* Signed Mandates */}
        <div className="bg-card rounded-xl border border-border p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground mb-1">Signed Mandates</p>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold">12</span>
                <span className="text-sm text-muted-foreground">properties</span>
              </div>
              <p className="text-sm text-primary font-medium mt-1">R30.5M total value</p>
            </div>
            <ChevronRight size={20} className="text-muted-foreground" />
          </div>
        </div>

        {/* Deals in Progress */}
        <div className="bg-card rounded-xl border border-border p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground mb-1">Deals in Progress</p>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold">4</span>
                <span className="text-sm text-muted-foreground">active deals</span>
              </div>
              <p className="text-sm text-primary font-medium mt-1">R8.2M pipeline</p>
            </div>
            <ChevronRight size={20} className="text-muted-foreground" />
          </div>
        </div>

        {/* Commission */}
        <div className="bg-card rounded-xl border border-border p-4">
          <p className="text-xs text-muted-foreground mb-2">Commission (January)</p>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground">Potential</p>
              <p className="text-lg font-bold">R245K</p>
            </div>
            <div className="h-8 w-px bg-border" />
            <div>
              <p className="text-xs text-muted-foreground">Received</p>
              <p className="text-lg font-bold text-emerald-600">R82K</p>
            </div>
            <ChevronRight size={20} className="text-muted-foreground" />
          </div>
        </div>
      </div>

      {/* Stock Level */}
      <div className={`rounded-xl p-4 mb-6 ${stock.bgColor}`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`w-3 h-3 rounded-full ${stock.color}`} />
            <div>
              <p className={`text-sm font-medium ${stock.textColor}`}>Mandate Stock: {stock.label}</p>
              <p className="text-xs text-muted-foreground">12 active listings across 6 suburbs</p>
            </div>
          </div>
          <Building2 size={20} className={stock.textColor} />
        </div>
      </div>

      {/* This Week */}
      <div className="mb-6">
        <h2 className="text-sm font-semibold text-muted-foreground mb-3">This Week</h2>
        <div className="grid grid-cols-2 gap-2">
          {thisWeek.map((item, i) => {
            const Icon = item.icon;
            return (
              <div 
                key={i} 
                className={`bg-card rounded-xl border p-3 ${
                  item.urgent ? 'border-red-200' : 'border-border'
                }`}
              >
                <div className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                    item.urgent ? 'bg-red-100' : 'bg-muted'
                  }`}>
                    <Icon size={16} className={item.urgent ? 'text-red-600' : 'text-muted-foreground'} />
                  </div>
                  <div>
                    <p className={`text-lg font-bold ${item.urgent ? 'text-red-700' : ''}`}>{item.count}</p>
                    <p className="text-xs text-muted-foreground">{item.label}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Lead Overview */}
      <div>
        <h2 className="text-sm font-semibold text-muted-foreground mb-3">Lead Overview</h2>
        <div className="space-y-2">
          {/* Mandate Leads */}
          <button 
            onClick={onNavigateToMandateLeads}
            className="w-full bg-card rounded-xl border border-border p-4 flex items-center justify-between hover:border-blue-200 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                <span className="text-blue-600 font-bold text-sm">S</span>
              </div>
              <div className="text-left">
                <p className="font-medium">Seller Leads</p>
                <p className="text-xs text-muted-foreground">8 active leads</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-primary">View</span>
              <ChevronRight size={16} className="text-muted-foreground" />
            </div>
          </button>

          {/* Sales Leads */}
          <button 
            onClick={onNavigateToSalesLeads}
            className="w-full bg-card rounded-xl border border-border p-4 flex items-center justify-between hover:border-emerald-200 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center">
                <span className="text-emerald-600 font-bold text-sm">B</span>
              </div>
              <div className="text-left">
                <p className="font-medium">Buyer Leads</p>
                <p className="text-xs text-muted-foreground">5 active leads</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-primary">View</span>
              <ChevronRight size={16} className="text-muted-foreground" />
            </div>
          </button>
        </div>
      </div>

      {/* Floating Profile Button */}
      <div className="fixed bottom-6 right-6 z-30">
        <button className="w-14 h-14 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-lg shadow-lg">
          AS
        </button>
      </div>
    </div>
  );
}

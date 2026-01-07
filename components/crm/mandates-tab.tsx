'use client';

import { useState } from 'react';
import { Search, MessageCircle, Phone, MapPin, Building2, Users, FileText, ChevronRight, Flame, Thermometer, Snowflake } from 'lucide-react';

export default function MandatesTab() {
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState('leads');
  const [suburbFilter, setSuburbFilter] = useState('all');

  // Top stats
  const stats = {
    currentMandateValue: 32500000,
    propertyCount: 6,
    activeLeads: 18,
  };

  // Stock per suburb
  const suburbStock = [
    { id: 1, suburb: 'Sandton', count: 3, value: 12500000, level: 'good' },
    { id: 2, suburb: 'Rosebank', count: 2, value: 8000000, level: 'good' },
    { id: 3, suburb: 'Fourways', count: 1, value: 4500000, level: 'low' },
    { id: 4, suburb: 'Camps Bay', count: 2, value: 9500000, level: 'medium' },
    { id: 5, suburb: 'Constantia', count: 1, value: 6200000, level: 'low' },
  ];

  // Mandate leads data
  const mandateLeads = [
    { id: 1, owner: 'John van der Berg', address: '45 Ocean View Rd', suburb: 'Camps Bay', potentialPrice: 4500000, segment: 'hot', lastContact: '1d ago', messages: 8 },
    { id: 2, owner: 'Themba Ndlovu', address: '12 Parklands Drive', suburb: 'Sandton', potentialPrice: 2800000, segment: 'hot', lastContact: '2h ago', messages: 12 },
    { id: 3, owner: 'Lisa Thompson', address: '88 Vineyard Estate', suburb: 'Constantia', potentialPrice: 6200000, segment: 'warm', lastContact: '3d ago', messages: 5 },
    { id: 4, owner: 'Peter Mokena', address: '22 Hillside Ave', suburb: 'Rosebank', potentialPrice: 3200000, segment: 'warm', lastContact: '1w ago', messages: 3 },
    { id: 5, owner: 'Sarah du Plessis', address: '101 Garden Lane', suburb: 'Fourways', potentialPrice: 4500000, segment: 'cold', lastContact: '2w ago', messages: 2 },
    { id: 6, owner: 'Mike Johnson', address: '55 Beach Road', suburb: 'Camps Bay', potentialPrice: 5000000, segment: 'hot', lastContact: '4h ago', messages: 10 },
    { id: 7, owner: 'Anele Dlamini', address: '33 Oak Street', suburb: 'Sandton', potentialPrice: 3800000, segment: 'warm', lastContact: '5d ago', messages: 4 },
  ];

  const formatRand = (value: number) => {
    if (value >= 1000000) {
      return `R${(value / 1000000).toFixed(1)}M`;
    }
    return `R${(value / 1000).toFixed(0)}K`;
  };

  const filters = [
    { id: 'all', label: 'All', icon: null },
    { id: 'hot', label: 'Hot', icon: Flame },
    { id: 'warm', label: 'Warm', icon: Thermometer },
    { id: 'cold', label: 'Cold', icon: Snowflake },
  ];

  const suburbs = ['all', ...new Set(mandateLeads.map(l => l.suburb))];

  const getSegmentStyle = (segment: string) => {
    switch (segment) {
      case 'hot': return { bg: 'bg-red-500', text: 'text-white', label: 'Hot' };
      case 'warm': return { bg: 'bg-amber-500', text: 'text-white', label: 'Warm' };
      case 'cold': return { bg: 'bg-sky-500', text: 'text-white', label: 'Cold' };
      default: return { bg: 'bg-gray-500', text: 'text-white', label: 'Unknown' };
    }
  };

  const getStockLevel = (level: string) => {
    switch (level) {
      case 'good': return { color: 'text-emerald-600', bg: 'bg-emerald-500', label: 'Good' };
      case 'medium': return { color: 'text-amber-600', bg: 'bg-amber-500', label: 'Medium' };
      case 'low': return { color: 'text-red-600', bg: 'bg-red-500', label: 'Low' };
      default: return { color: 'text-gray-600', bg: 'bg-gray-500', label: 'Unknown' };
    }
  };

  const filteredLeads = mandateLeads.filter(lead => {
    const matchesFilter = filter === 'all' || lead.segment === filter;
    const matchesSuburb = suburbFilter === 'all' || lead.suburb === suburbFilter;
    const matchesSearch = lead.owner.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          lead.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          lead.suburb.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSuburb && matchesSearch;
  });

  const getFilterCount = (filterId: string) => {
    if (filterId === 'all') return mandateLeads.length;
    return mandateLeads.filter(l => l.segment === filterId).length;
  };

  // Group leads by suburb for suburb view
  const leadsBySuburb = suburbs.filter(s => s !== 'all').reduce((acc, suburb) => {
    acc[suburb] = mandateLeads.filter(l => l.suburb === suburb);
    return acc;
  }, {} as Record<string, typeof mandateLeads>);

  return (
    <div className="p-4 md:p-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-1">Mandates</h1>
        <p className="text-muted-foreground">Manage your property listings and leads</p>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="bg-card rounded-2xl border border-border p-5">
          <p className="text-sm text-muted-foreground mb-1">Total Value</p>
          <p className="text-2xl md:text-3xl font-bold text-foreground">{formatRand(stats.currentMandateValue)}</p>
        </div>
        <div className="bg-card rounded-2xl border border-border p-5">
          <p className="text-sm text-muted-foreground mb-1">Properties</p>
          <p className="text-2xl md:text-3xl font-bold text-foreground">{stats.propertyCount}</p>
        </div>
        <div className="bg-card rounded-2xl border border-border p-5">
          <p className="text-sm text-muted-foreground mb-1">Active Leads</p>
          <p className="text-2xl md:text-3xl font-bold text-foreground">{stats.activeLeads}</p>
        </div>
      </div>

      {/* Suburb Stock Overview */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">Stock by Suburb</h2>
          <button 
            onClick={() => setViewMode('suburb')}
            className="text-sm text-primary hover:underline flex items-center gap-1"
          >
            View all <ChevronRight size={16} />
          </button>
        </div>
        <div className="flex gap-3 overflow-x-auto pb-2">
          {suburbStock.map(item => {
            const level = getStockLevel(item.level);
            return (
              <button
                key={item.id}
                onClick={() => {
                  setSuburbFilter(item.suburb);
                  setViewMode('leads');
                }}
                className={`flex-shrink-0 bg-card rounded-xl border border-border p-4 min-w-[160px] hover:border-primary/50 transition-all text-left ${
                  suburbFilter === item.suburb ? 'border-primary ring-2 ring-primary/20' : ''
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-sm">{item.suburb}</span>
                  <span className={`w-2 h-2 rounded-full ${level.bg}`}></span>
                </div>
                <p className="text-xl font-bold">{formatRand(item.value)}</p>
                <p className="text-xs text-muted-foreground">{item.count} {item.count === 1 ? 'property' : 'properties'}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Search and Filters */}
      <div className="space-y-4 mb-6">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
          <input
            type="text"
            placeholder="Search leads..."
            className="w-full pl-11 pr-4 py-3 rounded-xl bg-card border border-border focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Filter Row */}
        <div className="flex items-center gap-3 flex-wrap">
          {/* View Toggle */}
          <div className="flex bg-muted rounded-lg p-1">
            <button
              onClick={() => { setViewMode('leads'); }}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                viewMode === 'leads'
                  ? 'bg-card text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              All Leads
            </button>
            <button
              onClick={() => setViewMode('suburb')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                viewMode === 'suburb'
                  ? 'bg-card text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              By Suburb
            </button>
          </div>

          <div className="h-6 w-px bg-border hidden md:block"></div>

          {/* Temperature Filters */}
          <div className="flex gap-2">
            {filters.map(f => {
              const Icon = f.icon;
              const count = getFilterCount(f.id);
              return (
                <button
                  key={f.id}
                  onClick={() => setFilter(f.id)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                    filter === f.id
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {Icon && <Icon size={14} />}
                  <span>{f.label}</span>
                  <span className={`text-xs ${filter === f.id ? 'text-primary-foreground/70' : 'text-muted-foreground'}`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Suburb Filter Pill */}
        {suburbFilter !== 'all' && viewMode === 'leads' && (
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Filtered by:</span>
            <button
              onClick={() => setSuburbFilter('all')}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium hover:bg-primary/20 transition-colors"
            >
              <MapPin size={14} />
              {suburbFilter}
              <span className="ml-1">×</span>
            </button>
          </div>
        )}
      </div>

      {/* Leads View */}
      {viewMode === 'leads' && (
        <div className="space-y-2">
          {filteredLeads.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground bg-card rounded-xl border border-border">
              <FileText size={40} className="mx-auto mb-3 opacity-30" />
              <p>No mandate leads found</p>
              <p className="text-sm">Try adjusting your filters</p>
            </div>
          ) : (
            filteredLeads.map(lead => {
              const segment = getSegmentStyle(lead.segment);
              return (
                <div 
                  key={lead.id} 
                  className="bg-card rounded-xl border border-border hover:border-primary/30 transition-all cursor-pointer group"
                >
                  <div className="p-4 flex items-center gap-4">
                    {/* Segment Indicator */}
                    <div className={`w-1 h-12 rounded-full ${segment.bg} flex-shrink-0`}></div>
                    
                    {/* Main Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-0.5">
                        <h3 className="font-semibold truncate">{lead.owner}</h3>
                      </div>
                      <p className="text-sm text-muted-foreground truncate">{lead.address}</p>
                      <div className="flex items-center gap-3 mt-1.5">
                        <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                          <MapPin size={12} />
                          {lead.suburb}
                        </span>
                        <span className="text-xs text-muted-foreground">•</span>
                        <span className="text-xs text-muted-foreground">{lead.lastContact}</span>
                      </div>
                    </div>

                    {/* Price & Actions */}
                    <div className="text-right flex-shrink-0">
                      <p className="text-lg font-bold text-primary">{formatRand(lead.potentialPrice)}</p>
                      <div className="flex gap-1 mt-2 justify-end opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="p-2 hover:bg-muted rounded-lg" title="Message">
                          <MessageCircle size={16} className="text-muted-foreground hover:text-primary" />
                        </button>
                        <button className="p-2 hover:bg-muted rounded-lg" title="Call">
                          <Phone size={16} className="text-muted-foreground hover:text-primary" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}

      {/* Suburb View */}
      {viewMode === 'suburb' && (
        <div className="space-y-4">
          {Object.entries(leadsBySuburb).map(([suburb, leads]) => {
            const suburbInfo = suburbStock.find(s => s.suburb === suburb);
            const level = suburbInfo ? getStockLevel(suburbInfo.level) : getStockLevel('unknown');
            const filteredSuburbLeads = leads.filter(lead => filter === 'all' || lead.segment === filter);
            
            if (filteredSuburbLeads.length === 0) return null;

            return (
              <div key={suburb} className="bg-card rounded-xl border border-border overflow-hidden">
                {/* Suburb Header */}
                <div className="px-5 py-4 border-b border-border flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-3 h-3 rounded-full ${level.bg}`}></div>
                    <div>
                      <h3 className="font-semibold">{suburb}</h3>
                      <p className="text-xs text-muted-foreground">{filteredSuburbLeads.length} leads • {suburbInfo?.count || 0} properties</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-lg">{formatRand(suburbInfo?.value || 0)}</p>
                    <p className={`text-xs ${level.color}`}>{level.label} stock</p>
                  </div>
                </div>
                
                {/* Leads in Suburb */}
                <div className="divide-y divide-border">
                  {filteredSuburbLeads.map(lead => {
                    const segment = getSegmentStyle(lead.segment);
                    return (
                      <div key={lead.id} className="px-5 py-3 flex items-center gap-4 hover:bg-muted/30 transition-colors cursor-pointer">
                        <div className={`w-1 h-8 rounded-full ${segment.bg} flex-shrink-0`}></div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium truncate">{lead.owner}</p>
                          <p className="text-sm text-muted-foreground truncate">{lead.address}</p>
                        </div>
                        <div className="text-right flex-shrink-0">
                          <p className="font-semibold text-primary">{formatRand(lead.potentialPrice)}</p>
                          <p className="text-xs text-muted-foreground">{lead.lastContact}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

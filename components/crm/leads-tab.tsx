'use client';

import { useState } from 'react';
import { Search, MessageCircle, Phone, MapPin, TrendingUp, Building2 } from 'lucide-react';

export default function LeadsTab() {
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState('people');

  const allLeads = [
    { id: 1, name: 'Sarah Johnson', property: '123 Maple Ave', price: '2.5M', segment: 'hot', lastContact: '2h ago', messages: 12 },
    { id: 2, name: 'Michael Chen', property: '456 Oak Dr', price: '1.8M', segment: 'hot', lastContact: '1d ago', messages: 8 },
    { id: 3, name: 'Emma Williams', property: '789 Pine St', price: '2.2M', segment: 'warm', lastContact: '3d ago', messages: 5 },
    { id: 4, name: 'James Patterson', property: 'Downtown Loft', price: '3.5M', segment: 'warm', lastContact: '4h ago', messages: 3 },
    { id: 5, name: 'Lisa Anderson', property: '321 Elm Ave', price: '1.5M', segment: 'cold', lastContact: '1w ago', messages: 1 },
    { id: 6, name: 'David Brown', property: 'Beachfront Condo', price: '2.8M', segment: 'hot', lastContact: '6h ago', messages: 15 },
    { id: 7, name: 'Jessica Lee', property: 'Mountain Home', price: '1.2M', segment: 'warm', lastContact: '2d ago', messages: 4 },
  ];

  const properties = [
    { id: 1, address: '123 Maple Ave', leads: 5, price: '2.5M', segment: 'hot', inquiries: 8, lastUpdate: '1h ago' },
    { id: 2, address: 'Downtown Loft', leads: 4, price: '3.5M', segment: 'hot', inquiries: 6, lastUpdate: '2h ago' },
    { id: 3, address: 'Beachfront Condo', leads: 3, price: '2.8M', segment: 'warm', inquiries: 5, lastUpdate: '3h ago' },
    { id: 4, address: '456 Oak Dr', leads: 2, price: '1.8M', segment: 'warm', inquiries: 3, lastUpdate: '1d ago' },
    { id: 5, address: '789 Pine St', leads: 1, price: '2.2M', segment: 'cold', inquiries: 2, lastUpdate: '3d ago' },
  ];

  const filters = [
    { id: 'all', label: 'All', count: viewMode === 'people' ? allLeads.length : properties.length },
    { id: 'hot', label: 'Hot', count: viewMode === 'people' ? allLeads.filter(l => l.segment === 'hot').length : properties.filter(p => p.segment === 'hot').length },
    { id: 'warm', label: 'Warm', count: viewMode === 'people' ? allLeads.filter(l => l.segment === 'warm').length : properties.filter(p => p.segment === 'warm').length },
    { id: 'cold', label: 'Cold', count: viewMode === 'people' ? allLeads.filter(l => l.segment === 'cold').length : properties.filter(p => p.segment === 'cold').length },
  ];

  const getSegmentColor = (segment: string) => {
    switch (segment) {
      case 'hot': return 'bg-red-100 text-red-800 border border-red-300';
      case 'warm': return 'bg-amber-100 text-amber-800 border border-amber-300';
      case 'cold': return 'bg-blue-100 text-blue-800 border border-blue-300';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredLeads = allLeads.filter(lead => {
    const matchesFilter = filter === 'all' || lead.segment === filter;
    const matchesSearch = lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          lead.property.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const filteredProperties = properties.filter(prop => {
    const matchesFilter = filter === 'all' || prop.segment === filter;
    const matchesSearch = prop.address.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="p-4 md:p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Leads</h1>

      {/* Search Bar */}
      <div className="mb-4 relative">
        <Search className="absolute left-3 top-3 text-muted-foreground" size={18} />
        <input
          type="text"
          placeholder={viewMode === 'people' ? "Search by name or property..." : "Search by property address..."}
          className="w-full pl-10 pr-4 py-2 rounded-lg bg-card border border-border focus:outline-none focus:ring-2 focus:ring-primary"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setViewMode('people')}
          className={`px-4 py-2 rounded-full font-medium transition-colors flex items-center gap-2 ${
            viewMode === 'people'
              ? 'bg-primary text-primary-foreground'
              : 'bg-muted text-foreground hover:bg-muted/70'
          }`}
        >
          <span>People</span>
        </button>
        <button
          onClick={() => setViewMode('properties')}
          className={`px-4 py-2 rounded-full font-medium transition-colors flex items-center gap-2 ${
            viewMode === 'properties'
              ? 'bg-primary text-primary-foreground'
              : 'bg-muted text-foreground hover:bg-muted/70'
          }`}
        >
          <Building2 size={16} />
          <span>Properties</span>
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        {filters.map(f => (
          <button
            key={f.id}
            onClick={() => setFilter(f.id)}
            className={`whitespace-nowrap px-4 py-2 rounded-full font-medium transition-colors ${
              filter === f.id
                ? 'bg-primary text-primary-foreground'
                : 'bg-muted text-foreground hover:bg-muted/70'
            }`}
          >
            {f.label} ({f.count})
          </button>
        ))}
      </div>

      {/* People View */}
      {viewMode === 'people' && (
        <div className="space-y-3">
          {filteredLeads.map(lead => (
            <div key={lead.id} className="bg-card p-4 rounded-lg border border-border hover:shadow-md transition-shadow cursor-pointer group">
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold">{lead.name}</h3>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${getSegmentColor(lead.segment)}`}>
                      {lead.segment}
                    </span>
                  </div>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground mb-2">
                    <MapPin size={16} />
                    <span className="truncate">{lead.property}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-semibold text-primary">{lead.price}</span>
                    <span className="text-xs text-muted-foreground">{lead.lastContact}</span>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <MessageCircle size={14} />
                      {lead.messages} messages
                    </div>
                  </div>
                </div>
                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="p-2 hover:bg-muted rounded-lg" title="Send message">
                    <MessageCircle size={18} className="text-primary" />
                  </button>
                  <button className="p-2 hover:bg-muted rounded-lg" title="Call">
                    <Phone size={18} className="text-primary" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Properties View */}
      {viewMode === 'properties' && (
        <div className="space-y-3">
          {filteredProperties.map(prop => (
            <div key={prop.id} className="bg-card p-4 rounded-lg border border-border hover:shadow-md transition-shadow cursor-pointer group">
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <Building2 size={18} className="text-primary flex-shrink-0" />
                    <h3 className="font-semibold">{prop.address}</h3>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${getSegmentColor(prop.segment)}`}>
                      {prop.segment}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 mt-2">
                    <span className="text-sm font-semibold text-primary">{prop.price}</span>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Users size={14} />
                      {prop.leads} active leads
                    </div>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <TrendingUp size={14} />
                      {prop.inquiries} inquiries
                    </div>
                    <span className="text-xs text-muted-foreground">{prop.lastUpdate}</span>
                  </div>
                </div>
                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity flex-col">
                  <button className="p-2 hover:bg-muted rounded-lg" title="View property">
                    <Building2 size={18} className="text-primary" />
                  </button>
                  <button className="p-2 hover:bg-muted rounded-lg" title="Message interested parties">
                    <MessageCircle size={18} className="text-primary" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

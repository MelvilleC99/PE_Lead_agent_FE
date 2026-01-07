'use client';

import { useState, useMemo } from 'react';
import { Search, Home, ChevronRight } from 'lucide-react';
import { mockContacts } from './_components/mock-data';
import { Contact, LeadType, getScoreColor } from './_components/types';
import ContactDetailSheet from './_components/contact-detail-sheet';
import StageIndicator from './_components/stage-indicator';

interface ContactsPageProps {
  onNavigateHome?: () => void;
  initialLeadTypeFilter?: 'all' | LeadType;
}

export default function ContactsPage({ onNavigateHome, initialLeadTypeFilter = 'all' }: ContactsPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [leadTypeFilter, setLeadTypeFilter] = useState<'all' | LeadType>(initialLeadTypeFilter);
  const [suburbFilter, setSuburbFilter] = useState<string>('all');
  const [activeFilter, setActiveFilter] = useState<'all' | 'active' | 'inactive'>('all');
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);

  // Get unique suburbs
  const suburbs = useMemo(() => {
    const uniqueSuburbs = [...new Set(mockContacts.map(c => c.suburb))];
    return uniqueSuburbs.sort();
  }, []);

  // Filter contacts
  const filteredContacts = useMemo(() => {
    return mockContacts.filter(contact => {
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const matchesSearch = 
          contact.firstName.toLowerCase().includes(query) ||
          contact.lastName.toLowerCase().includes(query) ||
          contact.address.toLowerCase().includes(query) ||
          contact.suburb.toLowerCase().includes(query);
        if (!matchesSearch) return false;
      }
      
      if (leadTypeFilter !== 'all' && contact.leadType !== leadTypeFilter) return false;
      if (suburbFilter !== 'all' && contact.suburb !== suburbFilter) return false;
      if (activeFilter === 'active' && !contact.isActive) return false;
      if (activeFilter === 'inactive' && contact.isActive) return false;
      
      return true;
    });
  }, [searchQuery, leadTypeFilter, suburbFilter, activeFilter]);

  const formatDate = (dateStr: string | null) => {
    if (!dateStr) return 'Never';
    const date = new Date(dateStr);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString('en-ZA', { day: 'numeric', month: 'short' });
  };

  return (
    <div className="flex flex-col h-full bg-background">
      {/* Header */}
      <div className="px-4 py-3 border-b border-border bg-card">
        <div className="flex items-center justify-between mb-3">
          <p className="text-sm text-muted-foreground">{filteredContacts.length} contacts</p>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
          <input
            type="text"
            placeholder="Search contacts..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-muted border-0 focus:outline-none focus:ring-2 focus:ring-primary/50"
          />
        </div>
      </div>

      {/* Filters */}
      <div className="px-4 py-2 border-b border-border bg-card">
        <div className="flex gap-2 overflow-x-auto pb-1">
          {/* Lead Type Filter */}
          <select
            value={leadTypeFilter}
            onChange={(e) => setLeadTypeFilter(e.target.value as any)}
            className="px-3 py-1.5 rounded-lg bg-muted text-sm font-medium flex-shrink-0"
          >
            <option value="all">All Types</option>
            <option value="seller">Sellers</option>
            <option value="buyer">Buyers</option>
          </select>

          {/* Suburb Filter */}
          <select
            value={suburbFilter}
            onChange={(e) => setSuburbFilter(e.target.value)}
            className="px-3 py-1.5 rounded-lg bg-muted text-sm font-medium flex-shrink-0"
          >
            <option value="all">All Suburbs</option>
            {suburbs.map(suburb => (
              <option key={suburb} value={suburb}>{suburb}</option>
            ))}
          </select>

          {/* Active Filter */}
          <select
            value={activeFilter}
            onChange={(e) => setActiveFilter(e.target.value as any)}
            className="px-3 py-1.5 rounded-lg bg-muted text-sm font-medium flex-shrink-0"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>
      </div>

      {/* Contacts List */}
      <div className="flex-1 overflow-y-auto">
        {filteredContacts.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-48 text-center px-8">
            <p className="text-muted-foreground">No contacts found</p>
          </div>
        ) : (
          <div className="divide-y divide-border">
            {filteredContacts.map(contact => {
              const scoreColors = getScoreColor(contact.score);
              
              return (
                <button
                  key={contact.id}
                  onClick={() => setSelectedContact(contact)}
                  className={`w-full px-4 py-3 hover:bg-muted/30 transition-colors text-left ${
                    !contact.isActive ? 'opacity-60' : ''
                  }`}
                >
                  {/* Top row: Score + Name + Type badge + Last contacted */}
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-2">
                      {/* Score Badge */}
                      <span className={`px-1.5 py-0.5 rounded text-[10px] font-semibold uppercase ${scoreColors.bg} ${scoreColors.text}`}>
                        {contact.score}
                      </span>
                      <h3 className="font-medium text-sm">
                        {contact.firstName} {contact.lastName}
                      </h3>
                      <span className={`px-1.5 py-0.5 rounded text-[10px] font-semibold text-white ${
                        contact.leadType === 'seller' ? 'bg-blue-500' : 'bg-emerald-500'
                      }`}>
                        {contact.leadType === 'seller' ? 'S' : 'B'}
                      </span>
                      {!contact.isActive && (
                        <span className="px-1.5 py-0.5 rounded text-[10px] font-medium bg-muted text-muted-foreground">
                          Inactive
                        </span>
                      )}
                    </div>
                    <span className="text-xs text-muted-foreground">{formatDate(contact.lastContactedAt)}</span>
                  </div>
                  
                  {/* Middle row: Suburb */}
                  <p className="text-xs text-muted-foreground mb-2">{contact.suburb}</p>
                  
                  {/* Bottom row: Stage indicator with dots */}
                  <div className="flex items-center justify-between">
                    <StageIndicator leadType={contact.leadType} stage={contact.stage} />
                    <ChevronRight size={16} className="text-muted-foreground" />
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Contact Detail Sheet */}
      {selectedContact && (
        <ContactDetailSheet 
          contact={selectedContact} 
          onClose={() => setSelectedContact(null)}
          onUpdate={(updated) => setSelectedContact(updated)}
        />
      )}
    </div>
  );
}

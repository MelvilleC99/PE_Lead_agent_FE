'use client';

import { useState } from 'react';
import { Search, ArrowLeft } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { formatDistanceToNow } from 'date-fns';
import ContactList from './contact-list';
import ConversationView from './conversation-view';
import ViewSwitcher from './view-switcher';
import PlatformFilter from './platform-filter';
import { conversations, properties } from './mock-data';

export default function MessagesTab() {
  const [viewMode, setViewMode] = useState<'lead' | 'property'>('lead');
  const [platformFilter, setPlatformFilter] = useState<'all' | 'whatsapp' | 'email'>('all');
  const [selectedConversation, setSelectedConversation] = useState<string | null>(null);
  const [selectedProperty, setSelectedProperty] = useState<string | null>(null);
  const [isMobileConversationOpen, setIsMobileConversationOpen] = useState(false);

  // Filter conversations based on platform
  const filteredConversations = conversations.filter(conv => {
    if (platformFilter === 'all') return true;
    return conv.platform === platformFilter;
  });

  // Filter properties based on conversations
  const filteredProperties = properties;

  const handleSelectConversation = (leadId: string) => {
    setSelectedConversation(leadId);
    setSelectedProperty(null);
    setIsMobileConversationOpen(true);
  };

  const handleSelectProperty = (propertyId: string) => {
    setSelectedProperty(propertyId);
    setSelectedConversation(null);
    setIsMobileConversationOpen(true);
  };

  const handleBackToList = () => {
    setIsMobileConversationOpen(false);
  };

  // Clear selections when switching view modes
  const handleViewModeChange = (mode: 'lead' | 'property') => {
    setViewMode(mode);
    setSelectedConversation(null);
    setSelectedProperty(null);
    setIsMobileConversationOpen(false);
  };

  return (
    <div className="flex flex-col h-screen bg-background">
      {/* Header with controls - Better desktop layout */}
      <div className="border-b border-border bg-card">
        <div className="p-4 md:p-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <h2 className="text-2xl font-bold">Messages</h2>
            <ViewSwitcher viewMode={viewMode} onViewModeChange={handleViewModeChange} />
          </div>
          
          <div className="mt-4">
            <PlatformFilter 
              selectedPlatform={platformFilter} 
              onPlatformChange={setPlatformFilter}
            />
          </div>
        </div>
      </div>

      {/* Main content area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Contact/Property List - FIXED WIDTH on desktop */}
        <div className={`
          w-full md:w-[400px] md:flex-shrink-0 border-r border-border bg-card
          ${isMobileConversationOpen ? 'hidden md:block' : 'block'}
        `}>
          {viewMode === 'lead' ? (
            <ContactList 
              conversations={filteredConversations}
              selectedId={selectedConversation}
              onSelect={handleSelectConversation}
              viewMode={viewMode}
            />
          ) : (
            <PropertyList
              properties={filteredProperties}
              selectedId={selectedProperty}
              onSelect={handleSelectProperty}
            />
          )}
        </div>

        {/* Conversation View - Full screen on mobile, fluid width on desktop */}
        <div className={`
          flex-1 flex flex-col min-w-0
          ${!isMobileConversationOpen ? 'hidden md:flex' : 'flex'}
        `}>
          {selectedConversation ? (
            <ConversationView 
              conversationId={selectedConversation}
              viewMode={viewMode}
              onBack={handleBackToList}
            />
          ) : selectedProperty ? (
            <PropertyConversationView
              propertyId={selectedProperty}
              onBack={handleBackToList}
            />
          ) : (
            <div className="hidden md:flex flex-1 items-center justify-center text-muted-foreground bg-muted/20">
              <div className="text-center">
                <p className="text-lg mb-2">No conversation selected</p>
                <p className="text-sm">
                  {viewMode === 'lead' 
                    ? 'Select a contact to view messages' 
                    : 'Select a property to view conversations'
                  }
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Property List Component (for property view mode)
function PropertyList({ properties, selectedId, onSelect }: any) {
  const [searchQuery, setSearchQuery] = useState('');
  
  const filteredProperties = properties.filter((prop: any) =>
    prop.property_address.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex flex-col h-full">
      {/* Search */}
      <div className="p-4 border-b border-border">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={18} />
          <Input
            type="text"
            placeholder="Search properties..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      {/* Properties List */}
      <div className="flex-1 overflow-y-auto">
        {filteredProperties.length === 0 ? (
          <div className="flex items-center justify-center h-32 text-muted-foreground text-sm">
            No properties found
          </div>
        ) : (
          <div className="divide-y divide-border">
            {filteredProperties.map((prop: any) => {
              const isSelected = selectedId === prop.property_id;
              
              return (
                <button
                  key={prop.property_id}
                  onClick={() => onSelect(prop.property_id)}
                  className={`
                    w-full p-4 text-left transition-colors
                    ${isSelected 
                      ? 'bg-muted border-l-4 border-l-primary' 
                      : 'hover:bg-muted/50 border-l-4 border-l-transparent'
                    }
                  `}
                >
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="font-semibold text-base">{prop.property_address}</h3>
                    {prop.unread_count > 0 && (
                      <span className="flex-shrink-0 bg-primary text-primary-foreground text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                        {prop.unread_count}
                      </span>
                    )}
                  </div>
                  
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span>{prop.conversation_count} conversation{prop.conversation_count !== 1 ? 's' : ''}</span>
                    <span>•</span>
                    <span>{formatDistanceToNow(new Date(prop.last_message_at), { addSuffix: true })}</span>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

// Property Conversation View (shows grouped conversations for a property)
function PropertyConversationView({ propertyId, onBack }: any) {
  const [selectedLead, setSelectedLead] = useState<string | null>(null);
  const property = properties.find(p => p.property_id === propertyId);
  
  if (!property) {
    return <div>Property not found</div>;
  }

  // If a lead is selected, show their conversation with back to leads option
  if (selectedLead) {
    const selectedLeadInfo = property.leads.find(l => l.lead_id === selectedLead);
    
    return (
      <div className="flex flex-col h-full bg-background">
        {/* Header with Back to Leads */}
        <div className="flex items-center gap-3 p-4 md:p-6 border-b border-border bg-card">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setSelectedLead(null)}
            className="gap-2"
          >
            <ArrowLeft size={18} />
            <span className="hidden sm:inline">{property.property_address}</span>
          </Button>
          
          <div className="h-6 w-px bg-border hidden sm:block" />
          
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-lg truncate">{selectedLeadInfo?.lead_name}</h3>
            <p className="text-sm text-muted-foreground md:hidden">{property.property_address}</p>
          </div>
        </div>

        {/* Messages for this lead on this property */}
        <ConversationView 
          conversationId={selectedLead}
          viewMode="property"
          onBack={() => setSelectedLead(null)}
          propertyFilter={propertyId}
          hideHeader={true}
        />
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-background">
      {/* Header */}
      <div className="flex items-center gap-3 p-4 md:p-6 border-b border-border bg-card">
        <Button
          variant="ghost"
          size="icon"
          onClick={onBack}
          className="md:hidden"
        >
          <ArrowLeft size={20} />
        </Button>
        
        <div className="flex-1">
          <h3 className="font-semibold text-lg">{property.property_address}</h3>
          <p className="text-sm text-muted-foreground">{property.leads.length} conversation{property.leads.length !== 1 ? 's' : ''}</p>
        </div>
      </div>

      {/* Grouped conversations */}
      <div className="flex-1 overflow-y-auto p-4 md:p-6">
        <div className="max-w-3xl mx-auto space-y-3">
          {property.leads.map((lead) => {
            const conversation = conversations.find(c => c.lead_id === lead.lead_id);
            return (
              <button
                key={lead.lead_id}
                onClick={() => setSelectedLead(lead.lead_id)}
                className="w-full p-4 rounded-lg border border-border hover:border-primary/50 hover:bg-muted/50 transition-colors text-left"
              >
                <div className="flex items-start justify-between gap-3 mb-2">
                  <h4 className="font-semibold">{lead.lead_name}</h4>
                  {conversation && (
                    <span className="text-xs text-muted-foreground">
                      {formatDistanceToNow(new Date(conversation.last_message_at), { addSuffix: true })}
                    </span>
                  )}
                </div>
                {conversation && (
                  <p className="text-sm text-muted-foreground mb-2">{conversation.last_message}</p>
                )}
                <span className="text-xs text-muted-foreground">{lead.message_count} message{lead.message_count !== 1 ? 's' : ''}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

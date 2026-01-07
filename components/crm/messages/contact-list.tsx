'use client';

import { Search, Mail, MessageCircle, AlertCircle, Clock } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { useState } from 'react';
import { formatDistanceToNow } from 'date-fns';

interface Conversation {
  lead_id: string;
  lead_name: string;
  property_id?: string;
  property_address?: string;
  last_message: string;
  last_message_at: string;
  unread_count: number;
  platform: 'whatsapp' | 'email';
  follow_up_priority?: 'urgent' | 'soon';
}

interface ContactListProps {
  conversations: Conversation[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  viewMode: 'lead' | 'property';
}

export default function ContactList({ 
  conversations, 
  selectedId, 
  onSelect,
  viewMode 
}: ContactListProps) {
  const [searchQuery, setSearchQuery] = useState('');

  // Filter conversations based on search
  const filteredConversations = conversations.filter(conv =>
    conv.lead_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    conv.property_address?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getPriorityIcon = (priority?: 'urgent' | 'soon') => {
    if (priority === 'urgent') return <AlertCircle size={16} className="text-red-500" />;
    if (priority === 'soon') return <Clock size={16} className="text-amber-500" />;
    return null;
  };

  const getPlatformIcon = (platform: 'whatsapp' | 'email') => {
    return platform === 'whatsapp' 
      ? <MessageCircle size={14} className="text-green-600" />
      : <Mail size={14} className="text-blue-600" />;
  };

  return (
    <div className="flex flex-col h-full">
      {/* Search */}
      <div className="p-4 border-b border-border">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={18} />
          <Input
            type="text"
            placeholder="Search contacts or messages..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      {/* Conversations List */}
      <div className="flex-1 overflow-y-auto">
        {filteredConversations.length === 0 ? (
          <div className="flex items-center justify-center h-32 text-muted-foreground text-sm">
            No conversations found
          </div>
        ) : (
          <div className="divide-y divide-border">
            {filteredConversations.map(conv => {
              const isSelected = selectedId === conv.lead_id;
              
              return (
                <button
                  key={conv.lead_id}
                  onClick={() => onSelect(conv.lead_id)}
                  className={`
                    w-full p-4 text-left transition-colors
                    ${isSelected 
                      ? 'bg-muted border-l-4 border-l-primary' 
                      : 'hover:bg-muted/50 border-l-4 border-l-transparent'
                    }
                  `}
                >
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <div className="flex items-center gap-2 flex-1 min-w-0">
                      {getPriorityIcon(conv.follow_up_priority)}
                      <span className="font-semibold truncate">{conv.lead_name}</span>
                    </div>
                    
                    <div className="flex items-center gap-2 flex-shrink-0">
                      {getPlatformIcon(conv.platform)}
                      <span className="text-xs text-muted-foreground">
                        {formatDistanceToNow(new Date(conv.last_message_at), { addSuffix: true })}
                      </span>
                    </div>
                  </div>
                  
                  {conv.property_address && (
                    <p className="text-xs text-muted-foreground mb-1 truncate">
                      {conv.property_address}
                    </p>
                  )}
                  
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm text-muted-foreground truncate flex-1">
                      {conv.last_message}
                    </p>
                    
                    {conv.unread_count > 0 && (
                      <span className="flex-shrink-0 bg-primary text-primary-foreground text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                        {conv.unread_count}
                      </span>
                    )}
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

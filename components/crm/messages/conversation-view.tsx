'use client';

import { ArrowLeft, Mail, MessageCircle, Check, CheckCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import MessageInput from './message-input';
import { format, isToday, isYesterday } from 'date-fns';
import { getMessagesForLead, getMessagesForLeadAndProperty, getConversationForLead } from './mock-data';

interface Message {
  id: string;
  content: string;
  platform: 'whatsapp' | 'email';
  direction: 'inbound' | 'outbound';
  status: 'sent' | 'delivered' | 'read';
  sent_at: string;
}

interface ConversationViewProps {
  conversationId: string;
  viewMode: 'lead' | 'property';
  onBack: () => void;
  propertyFilter?: string; // When viewing from property view
  hideHeader?: boolean; // Hide header when parent already shows it
}

export default function ConversationView({ conversationId, viewMode, onBack, propertyFilter, hideHeader = false }: ConversationViewProps) {
  // Get messages - filter by property if viewing from property view
  const allMessages = propertyFilter 
    ? getMessagesForLeadAndProperty(conversationId, propertyFilter)
    : getMessagesForLead(conversationId);
  
  const conversation = getConversationForLead(conversationId);
  
  if (!conversation) {
    return <div className="flex items-center justify-center h-full">Conversation not found</div>;
  }
  
  const formatMessageTime = (timestamp: string) => {
    const date = new Date(timestamp);
    if (isToday(date)) return format(date, 'HH:mm');
    if (isYesterday(date)) return `Yesterday ${format(date, 'HH:mm')}`;
    return format(date, 'MMM dd, HH:mm');
  };

  const getStatusIcon = (status: string, direction: string) => {
    if (direction === 'inbound') return null;
    
    if (status === 'read') return <CheckCheck size={14} className="text-blue-500" />;
    if (status === 'delivered') return <CheckCheck size={14} className="text-muted-foreground" />;
    return <Check size={14} className="text-muted-foreground" />;
  };

  const getPlatformIcon = (platform: 'whatsapp' | 'email') => {
    return platform === 'whatsapp'
      ? <MessageCircle size={12} className="text-green-600" />
      : <Mail size={12} className="text-blue-600" />;
  };

  return (
    <div className="flex flex-col h-full w-full bg-background">
      {/* Header - Only show if not hidden */}
      {!hideHeader && (
        <div className="flex items-center gap-3 p-4 md:p-6 border-b border-border bg-card flex-shrink-0">
          <Button
            variant="ghost"
            size="icon"
            onClick={onBack}
            className="md:hidden"
          >
            <ArrowLeft size={20} />
          </Button>
          
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-lg truncate">{conversation.lead_name}</h3>
            <p className="text-sm text-muted-foreground truncate">{conversation.property_address}</p>
          </div>
        </div>
      )}

      {/* Messages - Better spacing */}
      <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4 w-full">
        <div className="max-w-4xl mx-auto">
          {allMessages.map((message) => {
            const isOutbound = message.direction === 'outbound';
            
            return (
              <div
                key={message.id}
                className={`flex mb-4 ${isOutbound ? 'justify-end' : 'justify-start'}`}
              >
                <div className="max-w-[85%] md:max-w-[500px]">
                  <div
                    className={`
                      rounded-2xl px-4 py-3
                      ${isOutbound 
                        ? 'bg-primary text-primary-foreground' 
                        : 'bg-muted text-foreground'
                      }
                    `}
                  >
                    <p className="text-sm whitespace-pre-wrap break-words leading-relaxed">{message.content}</p>
                  </div>
                  
                  <div className={`flex items-center gap-1.5 mt-1.5 text-xs text-muted-foreground ${isOutbound ? 'justify-end' : 'justify-start'}`}>
                    {getPlatformIcon(message.platform)}
                    <span>{formatMessageTime(message.sent_at)}</span>
                    {getStatusIcon(message.status, message.direction)}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Message Input */}
      <MessageInput conversationId={conversationId} />
    </div>
  );
}

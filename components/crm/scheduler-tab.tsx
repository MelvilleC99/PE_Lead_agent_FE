'use client';

import { useState } from 'react';
import { Clock, Mail, MessageSquare, MessageCircle, AlertCircle, CheckCircle } from 'lucide-react';

export default function SchedulerTab({ onBack }: { onBack?: () => void }) {
  const [scheduledMessages] = useState([
    {
      id: 1,
      type: 'email',
      recipient: 'Sarah Johnson',
      template: 'Follow-up After 3 Days',
      scheduledFor: '2025-11-18 10:00 AM',
      status: 'scheduled',
      linkedLead: 'Sarah Johnson - 123 Maple Ave'
    },
    {
      id: 2,
      type: 'sms',
      recipient: 'Michael Chen',
      template: 'New Property Alert',
      scheduledFor: '2025-11-17 2:00 PM',
      status: 'scheduled',
      linkedLead: 'Michael Chen - 456 Oak Dr'
    },
    {
      id: 3,
      type: 'whatsapp',
      recipient: 'Emma Williams',
      template: 'Viewing Confirmation',
      scheduledFor: '2025-11-15 1:00 PM',
      status: 'sent',
      linkedLead: 'Emma Williams - 789 Pine St'
    },
    {
      id: 4,
      type: 'email',
      recipient: 'James Patterson',
      template: 'Offer Response',
      scheduledFor: '2025-11-20 9:00 AM',
      status: 'scheduled',
      linkedLead: 'James Patterson - Downtown Loft'
    },
    {
      id: 5,
      type: 'sms',
      recipient: 'Lisa Anderson',
      template: 'Follow-up After 3 Days',
      scheduledFor: '2025-11-21 11:00 AM',
      status: 'pending',
      linkedLead: 'Lisa Anderson - 321 Elm Ave'
    },
  ]);

  const [filter, setFilter] = useState('all');

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'email': return <Mail size={18} className="text-purple-500" />;
      case 'sms': return <MessageSquare size={18} className="text-blue-500" />;
      case 'whatsapp': return <MessageCircle size={18} className="text-green-500" />;
      default: return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'sent': return 'bg-green-100 text-green-800 border border-green-300';
      case 'scheduled': return 'bg-amber-100 text-amber-800 border border-amber-300';
      case 'pending': return 'bg-blue-100 text-blue-800 border border-blue-300';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon2 = (status: string) => {
    switch (status) {
      case 'sent': return <CheckCircle size={16} className="text-green-500" />;
      case 'scheduled': return <Clock size={16} className="text-amber-500" />;
      case 'pending': return <AlertCircle size={16} className="text-blue-500" />;
      default: return null;
    }
  };

  const filters = [
    { id: 'all', label: 'All', count: scheduledMessages.length },
    { id: 'scheduled', label: 'Scheduled', count: scheduledMessages.filter(m => m.status === 'scheduled').length },
    { id: 'sent', label: 'Sent', count: scheduledMessages.filter(m => m.status === 'sent').length },
    { id: 'pending', label: 'Pending', count: scheduledMessages.filter(m => m.status === 'pending').length },
  ];

  const filteredMessages = filter === 'all' ? scheduledMessages : scheduledMessages.filter(m => m.status === filter);

  return (
    <div className="p-4 md:p-6 max-w-4xl mx-auto">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Message Scheduler</h1>
          <p className="text-muted-foreground">View and manage scheduled messages and emails</p>
        </div>
        {onBack && (
          <button onClick={onBack} className="text-muted-foreground hover:text-foreground">
            ← Back
          </button>
        )}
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

      {/* Scheduled Messages List */}
      <div className="space-y-4">
        {filteredMessages.map(message => (
          <div key={message.id} className="bg-card p-4 rounded-lg border border-border hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-3 flex-1">
                <div className="flex-shrink-0 mt-1">
                  {getTypeIcon(message.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold">{message.recipient}</h3>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${getStatusColor(message.status)} inline-flex items-center gap-1`}>
                      {getStatusIcon2(message.status)}
                      {message.status}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">Template: {message.template}</p>
                  <p className="text-sm text-muted-foreground mb-2">Linked to: {message.linkedLead}</p>
                  <div className="flex items-center gap-1 text-sm font-medium text-primary">
                    <Clock size={16} />
                    {message.scheduledFor}
                  </div>
                </div>
              </div>
              <div className="flex gap-2 flex-col flex-shrink-0">
                {message.status === 'scheduled' && (
                  <>
                    <button className="px-3 py-1 text-xs bg-primary text-primary-foreground rounded hover:opacity-90 transition-opacity">
                      Send Now
                    </button>
                    <button className="px-3 py-1 text-xs bg-muted text-foreground rounded hover:bg-muted/70 transition-colors">
                      Reschedule
                    </button>
                  </>
                )}
                {message.status === 'sent' && (
                  <span className="text-xs text-green-600">Delivered</span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredMessages.length === 0 && (
        <div className="text-center py-12 text-muted-foreground">
          No {filter !== 'all' ? filter : ''} messages found
        </div>
      )}
    </div>
  );
}

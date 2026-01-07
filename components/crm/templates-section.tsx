'use client';

import { MessageSquare, Plus, Edit, Trash2 } from 'lucide-react';

export default function TemplatesSection() {
  const templates = [
    { 
      id: 1, 
      name: 'Viewing Confirmation', 
      content: 'Hi {ClientName}, Your viewing for {PropertyAddress} is confirmed for {ViewingTime}. Looking forward to seeing you!',
      usage: 24,
      channel: 'SMS'
    },
    { 
      id: 2, 
      name: 'Follow-up (3 days)', 
      content: 'Hi {ClientName}, Following up on the property at {PropertyAddress}. Would you like to discuss further or schedule another viewing?',
      usage: 18,
      channel: 'Email'
    },
    { 
      id: 3, 
      name: 'Offer Submitted', 
      content: 'Your offer of ${OfferPrice} for {PropertyAddress} has been submitted. We will update you as soon as we hear back.',
      usage: 7,
      channel: 'SMS'
    },
    { 
      id: 4, 
      name: 'New Property Alert', 
      content: 'New property matching your criteria: {PropertyAddress} - {PropertyPrice}. {PropertyDescription}. Interested in a viewing?',
      usage: 42,
      channel: 'Email'
    },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-lg">Message Templates</h3>
        <button className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:opacity-90 transition-opacity">
          <Plus size={18} />
          New Template
        </button>
      </div>

      <div className="grid gap-3">
        {templates.map(template => (
          <div key={template.id} className="bg-card p-4 rounded-lg border border-border">
            <div className="flex items-start justify-between gap-4 mb-3">
              <div className="flex-1 min-w-0">
                <h4 className="font-semibold">{template.name}</h4>
                <p className="text-xs text-muted-foreground">{template.channel} • Used {template.usage} times</p>
              </div>
              <div className="flex gap-2">
                <button className="p-2 hover:bg-muted rounded-lg transition-colors">
                  <Edit size={16} className="text-primary" />
                </button>
                <button className="p-2 hover:bg-muted rounded-lg transition-colors">
                  <Trash2 size={16} className="text-destructive" />
                </button>
              </div>
            </div>
            <p className="text-sm text-foreground bg-muted p-3 rounded-lg italic">"{template.content}"</p>
          </div>
        ))}
      </div>
    </div>
  );
}

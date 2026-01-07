'use client';

import { useState } from 'react';
import { Plus, Edit, Trash2, MessageSquare, Mail, MessageCircle } from 'lucide-react';

export default function TemplatesTab({ onBack }: { onBack?: () => void }) {
  const [templates, setTemplates] = useState([
    { 
      id: 1, 
      name: 'Viewing Confirmation', 
      channel: 'sms',
      content: 'Hi {ClientName}, your viewing for {PropertyAddress} is confirmed for {ViewingTime}. Looking forward to showing you this amazing property!',
      uses: 24
    },
    { 
      id: 2, 
      name: 'Follow-up After 3 Days', 
      channel: 'email',
      content: 'Hello {ClientName},\n\nI wanted to follow up regarding your interest in {PropertyAddress}. Do you have any questions about the property? I\'m here to help!',
      uses: 18
    },
    { 
      id: 3, 
      name: 'New Property Alert', 
      channel: 'sms',
      content: 'Great news {ClientName}! A new property matching your criteria just became available: {PropertyAddress} - {PropertyPrice}. Interested in a viewing?',
      uses: 31
    },
    { 
      id: 4, 
      name: 'Offer Response', 
      channel: 'whatsapp',
      content: 'Thank you for your offer on {PropertyAddress}. We\'ve received it and will get back to you within 24 hours with the seller\'s response.',
      uses: 12
    },
  ]);

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState({ name: '', channel: 'sms', content: '' });

  const getChannelIcon = (channel: string) => {
    switch (channel) {
      case 'sms': return <MessageSquare size={16} className="text-blue-500" />;
      case 'email': return <Mail size={16} className="text-purple-500" />;
      case 'whatsapp': return <MessageCircle size={16} className="text-green-500" />;
      default: return null;
    }
  };

  const handleSave = () => {
    if (editingId) {
      setTemplates(templates.map(t => t.id === editingId ? { ...formData, id: editingId, uses: t.uses } : t));
    } else {
      setTemplates([...templates, { ...formData, id: Date.now(), uses: 0 }]);
    }
    setFormData({ name: '', channel: 'sms', content: '' });
    setEditingId(null);
    setShowForm(false);
  };

  const handleEdit = (template: any) => {
    setFormData({ name: template.name, channel: template.channel, content: template.content });
    setEditingId(template.id);
    setShowForm(true);
  };

  const handleDelete = (id: number) => {
    setTemplates(templates.filter(t => t.id !== id));
  };

  return (
    <div className="p-4 md:p-6 max-w-4xl mx-auto">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Message Templates</h1>
          <p className="text-muted-foreground">Create and manage reusable message templates</p>
        </div>
        {onBack && (
          <button onClick={onBack} className="text-muted-foreground hover:text-foreground">
            ← Back
          </button>
        )}
      </div>

      {/* Create Template Form */}
      {showForm && (
        <div className="bg-card p-6 rounded-lg border border-border mb-6">
          <h2 className="text-xl font-bold mb-4">{editingId ? 'Edit' : 'Create'} Template</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Template Name</label>
              <input
                type="text"
                placeholder="e.g., Viewing Confirmation"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-3 py-2 rounded-lg bg-background border border-border focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Channel</label>
              <select
                value={formData.channel}
                onChange={(e) => setFormData({ ...formData, channel: e.target.value })}
                className="w-full px-3 py-2 rounded-lg bg-background border border-border focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="sms">SMS</option>
                <option value="email">Email</option>
                <option value="whatsapp">WhatsApp</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Message Content</label>
              <textarea
                placeholder="Use variables like {ClientName}, {PropertyAddress}, {ViewingTime}, {PropertyPrice}"
                value={formData.content}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                className="w-full px-3 py-2 rounded-lg bg-background border border-border focus:outline-none focus:ring-2 focus:ring-primary h-24 resize-none"
              />
              <p className="text-xs text-muted-foreground mt-1">Variables: {'{ClientName}'}, {'{PropertyAddress}'}, {'{ViewingTime}'}, {'{PropertyPrice}'}</p>
            </div>
            <div className="flex gap-2 justify-end">
              <button
                onClick={() => {
                  setFormData({ name: '', channel: 'sms', content: '' });
                  setEditingId(null);
                  setShowForm(false);
                }}
                className="px-4 py-2 rounded-lg border border-border hover:bg-muted transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
              >
                Save Template
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Templates List */}
      <div className="mb-6">
        {!showForm && (
          <button
            onClick={() => setShowForm(true)}
            className="w-full md:w-auto px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:opacity-90 transition-opacity flex items-center justify-center gap-2 mb-4"
          >
            <Plus size={18} />
            New Template
          </button>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {templates.map(template => (
            <div key={template.id} className="bg-card p-4 rounded-lg border border-border">
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-2">
                  {getChannelIcon(template.channel)}
                  <h3 className="font-semibold">{template.name}</h3>
                </div>
                <div className="flex gap-1">
                  <button
                    onClick={() => handleEdit(template)}
                    className="p-1 hover:bg-muted rounded transition-colors"
                    title="Edit"
                  >
                    <Edit size={16} />
                  </button>
                  <button
                    onClick={() => handleDelete(template.id)}
                    className="p-1 hover:bg-muted rounded transition-colors text-red-500"
                    title="Delete"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
              <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{template.content}</p>
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span className="capitalize bg-muted px-2 py-1 rounded">{template.channel}</span>
                <span>{template.uses} uses</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

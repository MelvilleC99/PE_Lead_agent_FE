'use client';

import { useState } from 'react';
import { X, Calendar } from 'lucide-react';

interface AddTaskModalProps {
  contactName: string;
  onClose: () => void;
  onAdd: (task: { title: string; dueDate: string; description?: string }) => void;
}

export default function AddTaskModal({ contactName, onClose, onAdd }: AddTaskModalProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [dueTime, setDueTime] = useState('09:00');

  const handleSubmit = () => {
    if (!title.trim() || !dueDate) return;
    
    const dateTime = `${dueDate}T${dueTime}:00`;
    onAdd({
      title: title.trim(),
      dueDate: dateTime,
      description: description.trim() || undefined,
    });
  };

  // Get tomorrow's date as minimum
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate = tomorrow.toISOString().split('T')[0];

  return (
    <>
      <div className="fixed inset-0 bg-black/50 z-[60]" onClick={onClose} />
      <div className="fixed bottom-0 left-0 right-0 bg-card rounded-t-2xl z-[60] max-h-[85vh] flex flex-col">
        {/* Header */}
        <div className="px-4 py-4 border-b border-border flex items-center justify-between">
          <div>
            <h3 className="font-semibold">Add Task</h3>
            <p className="text-xs text-muted-foreground">For {contactName}</p>
          </div>
          <button onClick={onClose} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-muted">
            <X size={20} />
          </button>
        </div>

        {/* Form */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {/* Title */}
          <div>
            <label className="text-sm font-medium mb-1.5 block">Task Title *</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Follow up call, Send documents..."
              className="w-full px-4 py-3 rounded-xl bg-muted border-0 focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
          </div>

          {/* Due Date */}
          <div>
            <label className="text-sm font-medium mb-1.5 block">Due Date *</label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                <input
                  type="date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  min={minDate}
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-muted border-0 focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
              </div>
              <input
                type="time"
                value={dueTime}
                onChange={(e) => setDueTime(e.target.value)}
                className="w-28 px-4 py-3 rounded-xl bg-muted border-0 focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>
          </div>

          {/* Quick Date Buttons */}
          <div className="flex gap-2 flex-wrap">
            {[
              { label: 'Today', days: 0 },
              { label: 'Tomorrow', days: 1 },
              { label: 'In 3 days', days: 3 },
              { label: 'Next week', days: 7 },
            ].map((opt) => {
              const date = new Date();
              date.setDate(date.getDate() + opt.days);
              const dateStr = date.toISOString().split('T')[0];
              return (
                <button
                  key={opt.label}
                  type="button"
                  onClick={() => setDueDate(dateStr)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                    dueDate === dateStr ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          {/* Description */}
          <div>
            <label className="text-sm font-medium mb-1.5 block">Notes (optional)</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Add any additional details..."
              rows={3}
              className="w-full px-4 py-3 rounded-xl bg-muted border-0 focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
            />
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-border flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 py-3 bg-muted text-foreground rounded-xl font-semibold"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={!title.trim() || !dueDate}
            className="flex-1 py-3 bg-primary text-primary-foreground rounded-xl font-semibold disabled:opacity-50"
          >
            Add Task
          </button>
        </div>
      </div>
    </>
  );
}

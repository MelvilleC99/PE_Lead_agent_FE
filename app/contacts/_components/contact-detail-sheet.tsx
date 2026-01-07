'use client';

import { useState } from 'react';
import { Phone, Mail, MapPin, Home, Building2, X, MessageCircle, Plus, CheckCircle, Circle, Clock, Mic, AlertCircle } from 'lucide-react';
import { Contact, Task, Note, getStagesForLeadType, getStageIndex, getScoreColor } from './types';
import { getTasksForContact, getNotesForContact } from './mock-data';
import AddTaskModal from './add-task-modal';
import AddNoteModal from './add-note-modal';

interface ContactDetailSheetProps {
  contact: Contact;
  onClose: () => void;
  onUpdate?: (contact: Contact) => void;
}

export default function ContactDetailSheet({ contact, onClose, onUpdate }: ContactDetailSheetProps) {
  const [showAddTask, setShowAddTask] = useState(false);
  const [showAddNote, setShowAddNote] = useState(false);
  const [localContact, setLocalContact] = useState(contact);
  
  // Get tasks and notes for this contact
  const tasks = getTasksForContact(contact.id);
  const notes = getNotesForContact(contact.id);

  const formatPrice = (price: number) => {
    if (price >= 1000000) return `R${(price / 1000000).toFixed(1)}M`;
    return `R${(price / 1000).toFixed(0)}K`;
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-ZA', { day: 'numeric', month: 'short' });
  };

  const formatDateTime = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-ZA', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
  };

  const getPropertyIcon = (type: string) => {
    switch (type) {
      case 'house': return Home;
      case 'apartment': return Building2;
      default: return Home;
    }
  };

  const getTaskStatusIcon = (status: Task['status']) => {
    switch (status) {
      case 'completed': return <CheckCircle size={16} className="text-emerald-500" />;
      case 'overdue': return <AlertCircle size={16} className="text-red-500" />;
      case 'ignored': return <Circle size={16} className="text-muted-foreground" />;
      default: return <Clock size={16} className="text-amber-500" />;
    }
  };

  const toggleActive = () => {
    const updated = { ...localContact, isActive: !localContact.isActive };
    setLocalContact(updated);
    onUpdate?.(updated);
  };

  const handleAddTask = (taskData: { title: string; dueDate: string; description?: string }) => {
    // In real app: save to Firebase
    console.log('Adding task:', taskData);
    setShowAddTask(false);
  };

  const handleAddNote = (noteData: { content: string; type: 'text' | 'voice'; voiceDuration?: number }) => {
    // In real app: save to Firebase
    console.log('Adding note:', noteData);
    setShowAddNote(false);
  };

  const Icon = getPropertyIcon(contact.propertyType);
  const stages = getStagesForLeadType(contact.leadType);
  const currentIndex = getStageIndex(contact.leadType, contact.stage);
  const scoreColors = getScoreColor(contact.score);

  return (
    <>
      <div className="fixed inset-0 bg-black/50 z-50" onClick={onClose} />
      <div className="fixed inset-x-0 bottom-0 top-12 bg-card rounded-t-2xl z-50 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-4 py-4 border-b border-border">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              {/* Score + Name + Type */}
              <div className="flex items-center gap-2 flex-wrap">
                <span className={`px-2 py-0.5 rounded text-xs font-semibold uppercase ${scoreColors.bg} ${scoreColors.text}`}>
                  {contact.score}
                </span>
                <h2 className="text-xl font-semibold">
                  {contact.firstName} {contact.lastName}
                </h2>
                <span className={`px-2 py-0.5 rounded text-xs font-semibold text-white ${
                  contact.leadType === 'seller' ? 'bg-blue-500' : 'bg-emerald-500'
                }`}>
                  {contact.leadType === 'seller' ? 'Seller' : 'Buyer'}
                </span>
              </div>
              <p className="text-sm text-muted-foreground mt-1">{contact.address}, {contact.suburb}</p>
            </div>
            <button onClick={onClose} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-muted">
              <X size={20} />
            </button>
          </div>

          {/* Active Toggle */}
          <div className="flex items-center justify-between mt-3 py-2 px-3 bg-muted/50 rounded-lg">
            <span className="text-sm">Status</span>
            <button
              onClick={toggleActive}
              className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors ${
                localContact.isActive 
                  ? 'bg-emerald-100 text-emerald-700' 
                  : 'bg-muted text-muted-foreground'
              }`}
            >
              {localContact.isActive ? 'Active' : 'Inactive'}
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4 space-y-5">
          {/* Quick Actions */}
          <div className="flex gap-2">
            <a href={`tel:${contact.phone}`} className="flex-1 flex items-center justify-center gap-2 py-3 bg-primary text-primary-foreground rounded-xl font-medium">
              <Phone size={18} />
              Call
            </a>
            <a href={`mailto:${contact.email}`} className="flex-1 flex items-center justify-center gap-2 py-3 bg-muted text-foreground rounded-xl font-medium">
              <Mail size={18} />
              Email
            </a>
            <button className="flex-1 flex items-center justify-center gap-2 py-3 bg-muted text-foreground rounded-xl font-medium">
              <MessageCircle size={18} />
              WhatsApp
            </button>
          </div>

          {/* Progress */}
          <div className="bg-muted/50 rounded-xl p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium">Progress</span>
              <span className="text-xs text-muted-foreground">
                Stage {currentIndex + 1} of {stages.length}
              </span>
            </div>
            
            <div className="flex items-center gap-1">
              {stages.map((stage, index) => {
                const isCompleted = index <= currentIndex;
                return (
                  <div key={stage.key} className="flex-1 flex items-center">
                    <div className={`h-2 flex-1 rounded-full ${
                      isCompleted
                        ? contact.leadType === 'seller' ? 'bg-blue-500' : 'bg-emerald-500'
                        : 'bg-muted'
                    }`} />
                  </div>
                );
              })}
            </div>
            <p className="text-sm text-muted-foreground mt-2">
              {stages[currentIndex]?.label}
            </p>
          </div>

          {/* Tasks */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                Tasks ({tasks.length})
              </h3>
              <button 
                onClick={() => setShowAddTask(true)}
                className="flex items-center gap-1 text-xs text-primary font-medium"
              >
                <Plus size={14} />
                Add
              </button>
            </div>
            
            {tasks.length === 0 ? (
              <div className="bg-muted/30 rounded-xl p-4 text-center">
                <p className="text-sm text-muted-foreground">No tasks yet</p>
              </div>
            ) : (
              <div className="space-y-2">
                {tasks.map(task => (
                  <div key={task.id} className="bg-muted/30 rounded-xl p-3 flex items-start gap-3">
                    {getTaskStatusIcon(task.status)}
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm font-medium ${task.status === 'completed' ? 'line-through text-muted-foreground' : ''}`}>
                        {task.title}
                      </p>
                      <p className={`text-xs ${task.status === 'overdue' ? 'text-red-500' : 'text-muted-foreground'}`}>
                        Due: {formatDate(task.dueDate)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Notes */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                Notes ({notes.length})
              </h3>
              <button 
                onClick={() => setShowAddNote(true)}
                className="flex items-center gap-1 text-xs text-primary font-medium"
              >
                <Plus size={14} />
                Add
              </button>
            </div>
            
            {notes.length === 0 ? (
              <div className="bg-muted/30 rounded-xl p-4 text-center">
                <p className="text-sm text-muted-foreground">No notes yet</p>
              </div>
            ) : (
              <div className="space-y-2">
                {notes.map(note => (
                  <div key={note.id} className="bg-muted/30 rounded-xl p-3">
                    <div className="flex items-start gap-2">
                      {note.type === 'voice' && (
                        <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <Mic size={12} className="text-primary" />
                        </div>
                      )}
                      <div className="flex-1 min-w-0">
                        <p className="text-sm">{note.content}</p>
                        <p className="text-xs text-muted-foreground mt-1">
                          {formatDateTime(note.createdAt)}
                          {note.type === 'voice' && note.voiceDuration && ` • ${Math.floor(note.voiceDuration / 60)}:${(note.voiceDuration % 60).toString().padStart(2, '0')}`}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="text-xs font-semibold text-muted-foreground mb-3 uppercase tracking-wide">Contact Details</h3>
            <div className="bg-muted/30 rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Phone</span>
                <span className="text-sm font-medium">{contact.phone}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Email</span>
                <span className="text-sm font-medium">{contact.email}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">ID Number</span>
                <span className="text-sm font-medium">{contact.idNumber}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Age</span>
                <span className="text-sm font-medium">{contact.age} years</span>
              </div>
            </div>
          </div>

          {/* Property Details */}
          <div>
            <h3 className="text-xs font-semibold text-muted-foreground mb-3 uppercase tracking-wide">Property Details</h3>
            <div className="bg-muted/30 rounded-xl p-4">
              <div className="flex items-start gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
                  <Icon size={20} className="text-muted-foreground" />
                </div>
                <div>
                  <p className="font-medium text-sm">{contact.address}</p>
                  <p className="text-xs text-muted-foreground">{contact.suburb}, {contact.city}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <p className="text-xs text-muted-foreground">Type</p>
                  <p className="text-sm font-medium capitalize">{contact.propertyType}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Erf Size</p>
                  <p className="text-sm font-medium">{contact.erfSize} m²</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Last Sold</p>
                  <p className="text-sm font-medium">{formatPrice(contact.lastSoldPrice)}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Est. Value</p>
                  <p className="text-sm font-medium">{formatPrice(contact.estimatedValue)}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Activity */}
          <div>
            <h3 className="text-xs font-semibold text-muted-foreground mb-3 uppercase tracking-wide">Activity</h3>
            <div className="bg-muted/30 rounded-xl p-4 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Added</span>
                <span>{new Date(contact.purchasedAt).toLocaleDateString('en-ZA', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Last Contacted</span>
                <span>{contact.lastContactedAt ? new Date(contact.lastContactedAt).toLocaleDateString('en-ZA', { day: 'numeric', month: 'short', year: 'numeric' }) : 'Never'}</span>
              </div>
            </div>
          </div>

          {/* Communication History Button */}
          <div>
            <button className="w-full py-3 border border-border rounded-xl text-sm font-medium text-muted-foreground">
              View Communication History →
            </button>
          </div>
        </div>
      </div>

      {/* Add Task Modal */}
      {showAddTask && (
        <AddTaskModal
          contactName={`${contact.firstName} ${contact.lastName}`}
          onClose={() => setShowAddTask(false)}
          onAdd={handleAddTask}
        />
      )}

      {/* Add Note Modal */}
      {showAddNote && (
        <AddNoteModal
          contactName={`${contact.firstName} ${contact.lastName}`}
          onClose={() => setShowAddNote(false)}
          onAdd={handleAddNote}
        />
      )}
    </>
  );
}

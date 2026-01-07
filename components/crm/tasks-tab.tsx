'use client';

import { useState, useMemo } from 'react';
import { Calendar, Clock, CheckCircle, Circle, AlertCircle, MapPin, Plus, ChevronLeft, ChevronRight, X, User } from 'lucide-react';
import { mockTasks, mockViewings, mockContacts } from '@/app/contacts/_components/mock-data';
import { Task, Viewing } from '@/app/contacts/_components/types';

type FilterType = 'all' | 'tasks' | 'viewings';

export default function TasksTab() {
  const [filterType, setFilterType] = useState<FilterType>('all');
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedContactId, setSelectedContactId] = useState<string>('all');

  // Combine tasks and viewings for display
  const allItems = useMemo(() => {
    const items: Array<{ type: 'task' | 'viewing'; data: Task | Viewing; date: Date; contactId: string; contactName: string }> = [];
    
    if (filterType === 'all' || filterType === 'tasks') {
      mockTasks.forEach(task => {
        const contact = mockContacts.find(c => c.id === task.contactId);
        items.push({
          type: 'task',
          data: task,
          date: new Date(task.dueDate),
          contactId: task.contactId,
          contactName: contact ? `${contact.firstName} ${contact.lastName}` : 'Unknown',
        });
      });
    }
    
    if (filterType === 'all' || filterType === 'viewings') {
      mockViewings.forEach(viewing => {
        const contact = mockContacts.find(c => c.id === viewing.contactId);
        items.push({
          type: 'viewing',
          data: viewing,
          date: new Date(viewing.dateTime),
          contactId: viewing.contactId,
          contactName: contact ? `${contact.firstName} ${contact.lastName}` : 'Unknown',
        });
      });
    }
    
    // Sort by date
    items.sort((a, b) => a.date.getTime() - b.date.getTime());
    
    return items;
  }, [filterType]);

  // Filter items by selected date and contact
  const filteredItems = useMemo(() => {
    return allItems.filter(item => {
      // Filter by date
      if (selectedDate && item.date.toDateString() !== selectedDate.toDateString()) {
        return false;
      }
      // Filter by contact
      if (selectedContactId !== 'all' && item.contactId !== selectedContactId) {
        return false;
      }
      return true;
    });
  }, [allItems, selectedDate, selectedContactId]);

  // Group filtered items by date
  const groupedItems = useMemo(() => {
    const groups: Record<string, typeof filteredItems> = {};
    
    filteredItems.forEach(item => {
      const dateKey = item.date.toDateString();
      if (!groups[dateKey]) {
        groups[dateKey] = [];
      }
      groups[dateKey].push(item);
    });
    
    return groups;
  }, [filteredItems]);

  // Get unique contacts that have items
  const contactsWithItems = useMemo(() => {
    const contactIds = new Set(allItems.map(i => i.contactId));
    return mockContacts.filter(c => contactIds.has(c.id));
  }, [allItems]);

  // Get items for a specific date (for calendar indicators)
  const getItemsForDate = (date: Date) => {
    return allItems.filter(item => item.date.toDateString() === date.toDateString());
  };

  // Calendar helpers
  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDay = firstDay.getDay();
    
    return { daysInMonth, startingDay };
  };

  const { daysInMonth, startingDay } = getDaysInMonth(currentMonth);

  const prevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
  };

  const nextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));
  };

  const handleDateSelect = (day: number) => {
    const newDate = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    
    // Toggle selection if same date clicked
    if (selectedDate && selectedDate.toDateString() === newDate.toDateString()) {
      setSelectedDate(null);
    } else {
      setSelectedDate(newDate);
    }
  };

  const clearFilters = () => {
    setSelectedDate(null);
    setSelectedContactId('all');
  };

  const formatDateHeader = (date: Date) => {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    if (date.toDateString() === today.toDateString()) return 'Today';
    if (date.toDateString() === tomorrow.toDateString()) return 'Tomorrow';
    
    return date.toLocaleDateString('en-ZA', { weekday: 'long', day: 'numeric', month: 'short' });
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-ZA', { hour: '2-digit', minute: '2-digit' });
  };

  const getTaskStatusIcon = (status: Task['status']) => {
    switch (status) {
      case 'completed': return <CheckCircle size={18} className="text-emerald-500" />;
      case 'overdue': return <AlertCircle size={18} className="text-red-500" />;
      case 'ignored': return <Circle size={18} className="text-muted-foreground" />;
      default: return <Clock size={18} className="text-amber-500" />;
    }
  };

  const taskCount = mockTasks.filter(t => t.status !== 'completed').length;
  const viewingCount = mockViewings.filter(v => v.status === 'scheduled').length;

  const today = new Date();
  const isToday = (day: number) => {
    return today.getDate() === day && 
           today.getMonth() === currentMonth.getMonth() && 
           today.getFullYear() === currentMonth.getFullYear();
  };

  const isSelected = (day: number) => {
    if (!selectedDate) return false;
    return selectedDate.getDate() === day && 
           selectedDate.getMonth() === currentMonth.getMonth() && 
           selectedDate.getFullYear() === currentMonth.getFullYear();
  };

  const getItemIndicators = (day: number) => {
    const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    const items = getItemsForDate(date);
    const hasTasks = items.some(i => i.type === 'task');
    const hasViewings = items.some(i => i.type === 'viewing');
    return { hasTasks, hasViewings };
  };

  const hasActiveFilters = selectedDate !== null || selectedContactId !== 'all';

  return (
    <div className="flex flex-col h-full bg-background">
      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto">
        {/* Header Stats */}
        <div className="px-4 py-3 bg-card">
          <div className="flex gap-3">
            <div className="flex-1 bg-amber-50 rounded-xl p-3">
              <div className="flex items-center gap-2">
                <Clock size={18} className="text-amber-600" />
                <span className="text-2xl font-bold text-amber-700">{taskCount}</span>
              </div>
              <p className="text-xs text-amber-600 mt-1">Tasks due</p>
            </div>
            <div className="flex-1 bg-blue-50 rounded-xl p-3">
              <div className="flex items-center gap-2">
                <MapPin size={18} className="text-blue-600" />
                <span className="text-2xl font-bold text-blue-700">{viewingCount}</span>
              </div>
              <p className="text-xs text-blue-600 mt-1">Viewings</p>
            </div>
          </div>
        </div>

        {/* Calendar */}
        <div className="px-4 py-3 bg-card border-b border-border">
          {/* Month Navigation */}
          <div className="flex items-center justify-between mb-3">
            <button onClick={prevMonth} className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-muted">
              <ChevronLeft size={20} />
            </button>
            <h3 className="font-semibold">
              {currentMonth.toLocaleDateString('en-ZA', { month: 'long', year: 'numeric' })}
            </h3>
            <button onClick={nextMonth} className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-muted">
              <ChevronRight size={20} />
            </button>
          </div>

          {/* Day Headers */}
          <div className="grid grid-cols-7 gap-1 mb-1">
            {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, i) => (
              <div key={i} className="text-center text-xs font-medium text-muted-foreground py-1">
                {day}
              </div>
            ))}
          </div>

          {/* Calendar Grid */}
          <div className="grid grid-cols-7 gap-1">
            {/* Empty cells for days before start of month */}
            {Array.from({ length: startingDay }).map((_, i) => (
              <div key={`empty-${i}`} className="aspect-square" />
            ))}
            
            {/* Days of month */}
            {Array.from({ length: daysInMonth }).map((_, i) => {
              const day = i + 1;
              const { hasTasks, hasViewings } = getItemIndicators(day);
              
              return (
                <button
                  key={day}
                  onClick={() => handleDateSelect(day)}
                  className={`aspect-square rounded-lg flex flex-col items-center justify-center relative transition-colors ${
                    isSelected(day)
                      ? 'bg-primary text-primary-foreground'
                      : isToday(day)
                      ? 'bg-primary/10 text-primary font-semibold'
                      : 'hover:bg-muted'
                  }`}
                >
                  <span className="text-sm">{day}</span>
                  
                  {/* Item indicators */}
                  {(hasTasks || hasViewings) && (
                    <div className="flex gap-0.5 mt-0.5">
                      {hasTasks && (
                        <span className={`w-1.5 h-1.5 rounded-full ${
                          isSelected(day) ? 'bg-primary-foreground' : 'bg-amber-500'
                        }`} />
                      )}
                      {hasViewings && (
                        <span className={`w-1.5 h-1.5 rounded-full ${
                          isSelected(day) ? 'bg-primary-foreground' : 'bg-blue-500'
                        }`} />
                      )}
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Filters */}
        <div className="px-4 py-2 bg-card border-b border-border">
          <div className="flex items-center gap-2">
            {/* Type Filter */}
            <div className="flex gap-1">
              {(['all', 'tasks', 'viewings'] as FilterType[]).map(type => (
                <button
                  key={type}
                  onClick={() => setFilterType(type)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-medium capitalize transition-colors ${
                    filterType === type ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>

            <div className="h-4 w-px bg-border" />

            {/* Contact Filter */}
            <div className="relative flex-1">
              <User size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <select
                value={selectedContactId}
                onChange={(e) => setSelectedContactId(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-muted text-xs font-medium appearance-none"
              >
                <option value="all">All Contacts</option>
                {contactsWithItems.map(contact => (
                  <option key={contact.id} value={contact.id}>
                    {contact.firstName} {contact.lastName}
                  </option>
                ))}
              </select>
            </div>

            {/* Clear Filters */}
            {hasActiveFilters && (
              <button
                onClick={clearFilters}
                className="flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-medium text-red-600 bg-red-50"
              >
                <X size={12} />
                Clear
              </button>
            )}
          </div>

          {/* Active Filter Indicator */}
          {selectedDate && (
            <div className="mt-2 flex items-center gap-2">
              <span className="text-xs text-muted-foreground">Showing:</span>
              <span className="text-xs font-medium bg-primary/10 text-primary px-2 py-0.5 rounded-full">
                {formatDateHeader(selectedDate)}
              </span>
            </div>
          )}
        </div>

        {/* List */}
        <div className="pb-24">
          {Object.keys(groupedItems).length === 0 ? (
            <div className="flex flex-col items-center justify-center h-48 text-center px-8">
              <Calendar size={48} className="text-muted-foreground/30 mb-4" />
              <p className="text-muted-foreground">No items scheduled</p>
              {hasActiveFilters && (
                <button
                  onClick={clearFilters}
                  className="mt-2 text-sm text-primary font-medium"
                >
                  Clear filters
                </button>
              )}
            </div>
          ) : (
            <div className="divide-y divide-border">
              {Object.entries(groupedItems).map(([dateKey, items]) => (
                <div key={dateKey}>
                  {/* Date Header */}
                  <div className="px-4 py-2 bg-muted/30 sticky top-0 z-10">
                    <p className="text-sm font-semibold">{formatDateHeader(new Date(dateKey))}</p>
                  </div>
                  
                  {/* Items */}
                  <div className="divide-y divide-border">
                    {items.map(item => (
                      <div 
                        key={`${item.type}-${item.data.id}`}
                        className="px-4 py-3 flex items-start gap-3"
                      >
                        {/* Icon */}
                        {item.type === 'task' ? (
                          getTaskStatusIcon((item.data as Task).status)
                        ) : (
                          <div className="w-[18px] h-[18px] rounded-full bg-blue-500 flex items-center justify-center flex-shrink-0">
                            <MapPin size={10} className="text-white" />
                          </div>
                        )}
                        
                        {/* Content */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded ${
                              item.type === 'task' ? 'bg-amber-100 text-amber-700' : 'bg-blue-100 text-blue-700'
                            }`}>
                              {item.type === 'task' ? 'TASK' : 'VIEWING'}
                            </span>
                            <span className="text-xs text-muted-foreground">{formatTime(item.date)}</span>
                          </div>
                          
                          <p className={`text-sm font-medium mt-1 ${
                            item.type === 'task' && (item.data as Task).status === 'completed' 
                              ? 'line-through text-muted-foreground' 
                              : ''
                          }`}>
                            {item.type === 'task' 
                              ? (item.data as Task).title 
                              : (item.data as Viewing).propertyAddress
                            }
                          </p>
                          
                          <p className="text-xs text-muted-foreground mt-0.5">
                            {item.contactName}
                            {item.type === 'viewing' && ` • ${(item.data as Viewing).suburb}`}
                          </p>
                        </div>
                        
                        {/* Status for tasks */}
                        {item.type === 'task' && (
                          <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full flex-shrink-0 ${
                            (item.data as Task).status === 'overdue' 
                              ? 'bg-red-100 text-red-700'
                              : (item.data as Task).status === 'completed'
                              ? 'bg-emerald-100 text-emerald-700'
                              : 'bg-muted text-muted-foreground'
                          }`}>
                            {(item.data as Task).status}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Floating Add Button */}
      <button className="fixed bottom-20 right-4 w-14 h-14 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-lg z-30">
        <Plus size={24} />
      </button>
    </div>
  );
}

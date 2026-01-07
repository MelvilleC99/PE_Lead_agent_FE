'use client';

import { useState } from 'react';
import { Calendar, Clock, MapPin, CheckCircle, XCircle, AlertCircle, ChevronLeft, ChevronRight } from 'lucide-react';

export default function ViewingsTab() {
  const [currentDate, setCurrentDate] = useState(new Date(2025, 10, 15)); // Nov 15, 2025

  const viewings = [
    { 
      id: 1, 
      clientName: 'Sarah Johnson', 
      property: '123 Maple Ave', 
      date: '2025-11-15', 
      time: '2:00 PM', 
      status: 'confirmed',
      notes: 'Client interested in viewing master bedroom'
    },
    { 
      id: 2, 
      clientName: 'James Patterson', 
      property: 'Downtown Loft', 
      date: '2025-11-15', 
      time: '4:00 PM', 
      status: 'pending',
      notes: 'Awaiting confirmation'
    },
    { 
      id: 3, 
      clientName: 'David Brown', 
      property: 'Beachfront Condo', 
      date: '2025-11-16', 
      time: '10:00 AM', 
      status: 'confirmed',
      notes: 'Early morning viewing'
    },
    { 
      id: 4, 
      clientName: 'Jessica Lee', 
      property: 'Mountain Home', 
      date: '2025-11-16', 
      time: '1:30 PM', 
      status: 'cancelled',
      notes: 'Client rescheduled'
    },
    { 
      id: 5, 
      clientName: 'Michael Chen', 
      property: '456 Oak Dr', 
      date: '2025-11-17', 
      time: '3:00 PM', 
      status: 'pending',
      notes: 'New viewing request'
    },
    { 
      id: 6, 
      clientName: 'Lisa Anderson', 
      property: '321 Elm Ave', 
      date: '2025-11-20', 
      time: '11:00 AM', 
      status: 'confirmed',
      notes: 'Follow-up viewing'
    },
  ];

  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const formatDateKey = (day: number) => {
    const year = currentDate.getFullYear();
    const month = String(currentDate.getMonth() + 1).padStart(2, '0');
    const dayStr = String(day).padStart(2, '0');
    return `${year}-${month}-${dayStr}`;
  };

  const getViewingsForDate = (day: number) => {
    const dateKey = formatDateKey(day);
    return viewings.filter(v => v.date === dateKey);
  };

  const daysInMonth = getDaysInMonth(currentDate);
  const firstDay = getFirstDayOfMonth(currentDate);
  const monthName = currentDate.toLocaleString('default', { month: 'long', year: 'numeric' });

  const calendarDays = [];
  for (let i = 0; i < firstDay; i++) {
    calendarDays.push(null);
  }
  for (let i = 1; i <= daysInMonth; i++) {
    calendarDays.push(i);
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'confirmed': return <CheckCircle className="text-green-500" size={16} />;
      case 'pending': return <AlertCircle className="text-amber-500" size={16} />;
      case 'cancelled': return <XCircle className="text-red-500" size={16} />;
      default: return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return 'bg-green-100 text-green-800 border border-green-300';
      case 'pending': return 'bg-amber-100 text-amber-800 border border-amber-300';
      case 'cancelled': return 'bg-red-100 text-red-800 border border-red-300';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  // Stats for current week
  const weekStart = new Date(currentDate);
  weekStart.setDate(weekStart.getDate() - weekStart.getDay());
  const weekViewings = viewings.filter(v => {
    const vDate = new Date(v.date);
    return vDate >= weekStart && vDate < new Date(weekStart.getTime() + 7 * 24 * 60 * 60 * 1000);
  });

  return (
    <div className="p-4 md:p-6 max-w-6xl mx-auto">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2">Viewings Schedule</h1>
        <p className="text-muted-foreground">Manage your property viewings and confirmations</p>
      </div>

      {/* Weekly Stats */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        <div className="bg-green-100 p-3 rounded-lg border border-green-300">
          <p className="text-xs text-green-700 font-semibold">Confirmed This Week</p>
          <p className="text-2xl font-bold text-green-900">{weekViewings.filter(v => v.status === 'confirmed').length}</p>
        </div>
        <div className="bg-amber-100 p-3 rounded-lg border border-amber-300">
          <p className="text-xs text-amber-700 font-semibold">Pending This Week</p>
          <p className="text-2xl font-bold text-amber-900">{weekViewings.filter(v => v.status === 'pending').length}</p>
        </div>
        <div className="bg-red-100 p-3 rounded-lg border border-red-300">
          <p className="text-xs text-red-700 font-semibold">Cancelled This Week</p>
          <p className="text-2xl font-bold text-red-900">{weekViewings.filter(v => v.status === 'cancelled').length}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar */}
        <div className="lg:col-span-1 bg-card p-4 rounded-lg border border-border">
          <div className="flex items-center justify-between mb-4">
            <button onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1))} className="p-1 hover:bg-muted rounded">
              <ChevronLeft size={20} />
            </button>
            <h2 className="font-semibold text-center flex-1">{monthName}</h2>
            <button onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1))} className="p-1 hover:bg-muted rounded">
              <ChevronRight size={20} />
            </button>
          </div>
          
          {/* Calendar Grid */}
          <div className="grid grid-cols-7 gap-1 mb-4">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
              <div key={day} className="text-center text-xs font-semibold text-muted-foreground py-2">
                {day}
              </div>
            ))}
            {calendarDays.map((day, i) => {
              const hasViewings = day && getViewingsForDate(day).length > 0;
              return (
                <div key={i} className={`aspect-square flex items-center justify-center rounded text-sm font-medium cursor-pointer transition-colors ${
                  day
                    ? hasViewings
                      ? 'bg-primary text-primary-foreground'
                      : 'hover:bg-muted'
                    : ''
                }`}>
                  {day}
                </div>
              );
            })}
          </div>

          {/* Schedule Viewing Button */}
          <button className="w-full bg-primary text-primary-foreground py-2 rounded-lg font-semibold hover:opacity-90 transition-opacity text-sm">
            Schedule Viewing
          </button>
        </div>

        {/* Viewings for Current Week */}
        <div className="lg:col-span-2">
          <h2 className="text-xl font-bold mb-4">Property Viewings This Week</h2>
          <div className="space-y-4 max-h-[600px] overflow-y-auto">
            {weekViewings.length > 0 ? (
              weekViewings.sort((a, b) => new Date(a.date + ' ' + a.time).getTime() - new Date(b.date + ' ' + b.time).getTime()).map(viewing => (
                <div key={viewing.id} className="bg-card p-4 rounded-lg border border-border hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3 flex-1">
                      <div className="flex-shrink-0 mt-1">
                        {getStatusIcon(viewing.status)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold mb-1">{viewing.clientName}</h3>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground mb-2">
                          <MapPin size={16} />
                          <span className="truncate">{viewing.property}</span>
                        </div>
                        <div className="flex items-center gap-4 mb-2">
                          <div className="flex items-center gap-1 text-sm">
                            <Calendar size={16} className="text-primary" />
                            {new Date(viewing.date).toLocaleDateString()}
                          </div>
                          <div className="flex items-center gap-1 text-sm">
                            <Clock size={16} className="text-primary" />
                            {viewing.time}
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground">{viewing.notes}</p>
                      </div>
                    </div>
                    <div className="flex-shrink-0 text-right">
                      <span className={`text-xs px-2 py-1 rounded-full font-medium ${getStatusColor(viewing.status)} mb-2 inline-block`}>
                        {viewing.status}
                      </span>
                      <div className="flex gap-2 mt-2 flex-col">
                        <button className="px-3 py-1 text-xs bg-primary text-primary-foreground rounded hover:opacity-90 transition-opacity">
                          Confirm
                        </button>
                        <button className="px-3 py-1 text-xs bg-muted text-foreground rounded hover:bg-muted/70 transition-colors">
                          Reschedule
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                No viewings scheduled for this week
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

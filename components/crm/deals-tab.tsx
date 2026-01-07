'use client';

import { useState } from 'useState';
import { ChevronRight, Clock } from 'lucide-react';

export default function DealsTab() {
  const stages = [
    { id: 'leads', label: 'Leads', color: 'bg-slate-100 text-slate-700' },
    { id: 'viewing_requested', label: 'Viewing Requested', color: 'bg-blue-100 text-blue-700' },
    { id: 'viewing_confirmed', label: 'Viewing Confirmed', color: 'bg-amber-100 text-amber-700' },
    { id: 'offer_submitted', label: 'Offer Submitted', color: 'bg-purple-100 text-purple-700' },
    { id: 'negotiating', label: 'Negotiating', color: 'bg-orange-100 text-orange-700' },
    { id: 'closed', label: 'Closed', color: 'bg-green-100 text-green-700' },
  ];

  const deals = [
    { id: 1, clientName: 'Sarah Johnson', property: '123 Maple Ave', price: '$2.5M', stage: 'viewing_confirmed', daysInStage: 2, nextDeadline: '2 days' },
    { id: 2, clientName: 'Michael Chen', property: '456 Oak Dr', price: '$1.8M', stage: 'offer_submitted', daysInStage: 5, nextDeadline: 'Today' },
    { id: 3, clientName: 'James Patterson', property: 'Downtown Loft', price: '$3.5M', stage: 'viewing_requested', daysInStage: 1, nextDeadline: '3 days' },
    { id: 4, clientName: 'David Brown', property: 'Beachfront Condo', price: '$2.8M', stage: 'negotiating', daysInStage: 8, nextDeadline: 'Tomorrow' },
    { id: 5, clientName: 'Lisa Anderson', property: '321 Elm Ave', price: '$1.5M', stage: 'closed', daysInStage: 15, nextDeadline: 'Closed' },
  ];

  const getDealsByStage = (stageId: string) => {
    return deals.filter(d => d.stage === stageId);
  };

  return (
    <div className="p-4 md:p-6 max-w-7xl mx-auto">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2">Deal Pipeline</h1>
        <p className="text-muted-foreground">Kanban view of your active deals</p>
      </div>

      {/* Kanban Board - Horizontal scroll on mobile */}
      <div className="overflow-x-auto pb-4">
        <div className="flex gap-4 min-w-max md:min-w-full">
          {stages.map(stage => {
            const stageDeal = getDealsByStage(stage.id);
            return (
              <div key={stage.id} className="flex-shrink-0 w-80 md:w-96">
                <div className={`${stage.color} rounded-t-lg px-4 py-3 font-semibold flex items-center justify-between`}>
                  <span>{stage.label}</span>
                  <span className="text-sm opacity-75">{stageDeal.length}</span>
                </div>
                <div className="bg-muted/30 rounded-b-lg p-3 min-h-96 space-y-3">
                  {stageDeal.map(deal => (
                    <div key={deal.id} className="bg-card p-3 rounded-lg border border-border cursor-move hover:shadow-md transition-shadow">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div className="flex-1 min-w-0">
                          <h4 className="font-semibold text-sm">{deal.clientName}</h4>
                          <p className="text-xs text-muted-foreground truncate">{deal.property}</p>
                        </div>
                      </div>
                      <div className="flex items-center justify-between text-xs mb-2">
                        <span className="font-semibold text-primary">{deal.price}</span>
                        <span className="text-muted-foreground">{deal.daysInStage}d in stage</span>
                      </div>
                      <div className="flex items-center gap-1 text-xs bg-red-100 text-red-700 px-2 py-1 rounded w-fit">
                        <Clock size={12} />
                        {deal.nextDeadline}
                      </div>
                    </div>
                  ))}
                  {stageDeal.length === 0 && (
                    <div className="text-center py-8 text-muted-foreground text-sm">No deals</div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

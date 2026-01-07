'use client';

import { Users, Building2 } from 'lucide-react';

interface ViewSwitcherProps {
  viewMode: 'lead' | 'property';
  onViewModeChange: (mode: 'lead' | 'property') => void;
}

export default function ViewSwitcher({ viewMode, onViewModeChange }: ViewSwitcherProps) {
  return (
    <div className="inline-flex rounded-lg border border-border bg-muted p-1">
      <button
        onClick={() => onViewModeChange('lead')}
        className={`
          flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-colors
          ${viewMode === 'lead' 
            ? 'bg-background text-foreground shadow-sm' 
            : 'text-muted-foreground hover:text-foreground'
          }
        `}
      >
        <Users size={16} />
        <span className="hidden sm:inline">Leads</span>
      </button>
      
      <button
        onClick={() => onViewModeChange('property')}
        className={`
          flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-colors
          ${viewMode === 'property' 
            ? 'bg-background text-foreground shadow-sm' 
            : 'text-muted-foreground hover:text-foreground'
          }
        `}
      >
        <Building2 size={16} />
        <span className="hidden sm:inline">Properties</span>
      </button>
    </div>
  );
}

'use client';

import { Mail, MessageCircle } from 'lucide-react';

interface PlatformFilterProps {
  selectedPlatform: 'all' | 'whatsapp' | 'email';
  onPlatformChange: (platform: 'all' | 'whatsapp' | 'email') => void;
}

export default function PlatformFilter({ selectedPlatform, onPlatformChange }: PlatformFilterProps) {
  const filters = [
    { value: 'all' as const, label: 'All', icon: null },
    { value: 'whatsapp' as const, label: 'WhatsApp', icon: MessageCircle },
    { value: 'email' as const, label: 'Email', icon: Mail },
  ];

  return (
    <div className="flex gap-2">
      {filters.map(filter => {
        const Icon = filter.icon;
        const isActive = selectedPlatform === filter.value;
        
        return (
          <button
            key={filter.value}
            onClick={() => onPlatformChange(filter.value)}
            className={`
              flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors
              ${isActive 
                ? 'bg-primary text-primary-foreground' 
                : 'bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground'
              }
            `}
          >
            {Icon && <Icon size={16} />}
            <span>{filter.label}</span>
          </button>
        );
      })}
    </div>
  );
}

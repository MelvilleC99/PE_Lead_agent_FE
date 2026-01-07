'use client';

import { LeadType, LeadStage, getStagesForLeadType, getStageIndex, getStageLabel } from './types';

interface StageIndicatorProps {
  leadType: LeadType;
  stage: LeadStage;
  showLabel?: boolean;
  size?: 'sm' | 'md';
}

export default function StageIndicator({ leadType, stage, showLabel = true, size = 'sm' }: StageIndicatorProps) {
  const stages = getStagesForLeadType(leadType);
  const currentIndex = getStageIndex(leadType, stage);
  const label = getStageLabel(leadType, stage);
  
  const dotSize = size === 'sm' ? 'w-2 h-2' : 'w-3 h-3';
  const lineHeight = size === 'sm' ? 'h-0.5' : 'h-1';
  const gap = size === 'sm' ? 'gap-0.5' : 'gap-1';
  
  return (
    <div className="flex items-center gap-2">
      {/* Dots */}
      <div className={`flex items-center ${gap}`}>
        {stages.map((s, index) => {
          const isFilled = index <= currentIndex;
          const isLast = index === stages.length - 1;
          
          return (
            <div key={s.key} className="flex items-center">
              {/* Dot */}
              <div 
                className={`${dotSize} rounded-full ${
                  isFilled 
                    ? leadType === 'seller' ? 'bg-blue-500' : 'bg-emerald-500'
                    : 'bg-muted-foreground/30'
                }`} 
              />
              {/* Connector line */}
              {!isLast && (
                <div 
                  className={`w-2 ${lineHeight} ${
                    index < currentIndex 
                      ? leadType === 'seller' ? 'bg-blue-500' : 'bg-emerald-500'
                      : 'bg-muted-foreground/20'
                  }`} 
                />
              )}
            </div>
          );
        })}
      </div>
      
      {/* Label */}
      {showLabel && (
        <span className={`text-muted-foreground ${size === 'sm' ? 'text-xs' : 'text-sm'}`}>
          {label}
        </span>
      )}
    </div>
  );
}

// Contact types

export type LeadType = 'buyer' | 'seller';
export type LeadScore = 'hot' | 'warm' | 'cold';

// Buyer stages: New Inquiry → Contacted → Viewing → Ready for Offer → Under Offer
export type BuyerStage = 'new_inquiry' | 'contacted' | 'viewing' | 'ready_for_offer' | 'under_offer';

// Seller stages: New Inquiry → Contacted → Mandate Signed → Photos Taken → Listed
export type SellerStage = 'new_inquiry' | 'contacted' | 'mandate_signed' | 'photos_taken' | 'listed';

export type LeadStage = BuyerStage | SellerStage;

export type TaskStatus = 'due' | 'overdue' | 'completed' | 'ignored';
export type NoteType = 'text' | 'voice';

export interface Contact {
  id: string;
  
  // Owner/Person details
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  idNumber: string;
  dateOfBirth: string;
  age: number;
  
  // Property details
  propertyId: string;
  address: string;
  suburb: string;
  city: string;
  propertyType: 'house' | 'apartment' | 'townhouse';
  erfSize?: number;
  lastSoldDate: string;
  lastSoldPrice: number;
  estimatedValue: number;
  
  // Lead management
  leadType: LeadType;
  stage: LeadStage;
  score: LeadScore;
  isActive: boolean;
  hasBeenContacted: boolean;
  
  // Dates
  purchasedAt: string;
  lastContactedAt: string | null;
  createdAt: string;
}

export interface Task {
  id: string;
  contactId: string;
  title: string;
  description?: string;
  dueDate: string;
  status: TaskStatus;
  createdAt: string;
  completedAt?: string;
}

export interface Note {
  id: string;
  contactId: string;
  content: string;
  type: NoteType;
  voiceUrl?: string;
  voiceDuration?: number; // seconds
  linkedTo?: {
    type: 'call' | 'task' | 'viewing';
    id: string;
  };
  createdAt: string;
}

export interface Viewing {
  id: string;
  contactId: string;
  propertyAddress: string;
  suburb: string;
  dateTime: string;
  status: 'scheduled' | 'completed' | 'cancelled' | 'no_show';
  notes?: string;
  createdAt: string;
}

// Stage definitions
export const buyerStages: { key: BuyerStage; label: string }[] = [
  { key: 'new_inquiry', label: 'New Inquiry' },
  { key: 'contacted', label: 'Contacted' },
  { key: 'viewing', label: 'Viewing' },
  { key: 'ready_for_offer', label: 'Ready for Offer' },
  { key: 'under_offer', label: 'Under Offer' },
];

export const sellerStages: { key: SellerStage; label: string }[] = [
  { key: 'new_inquiry', label: 'New Inquiry' },
  { key: 'contacted', label: 'Contacted' },
  { key: 'mandate_signed', label: 'Mandate Signed' },
  { key: 'photos_taken', label: 'Photos Taken' },
  { key: 'listed', label: 'Listed' },
];

export function getStagesForLeadType(leadType: LeadType) {
  return leadType === 'buyer' ? buyerStages : sellerStages;
}

export function getStageIndex(leadType: LeadType, stage: LeadStage): number {
  const stages = getStagesForLeadType(leadType);
  return stages.findIndex(s => s.key === stage);
}

export function getStageLabel(leadType: LeadType, stage: LeadStage): string {
  const stages = getStagesForLeadType(leadType);
  const found = stages.find(s => s.key === stage);
  return found?.label || stage;
}

export function getScoreColor(score: LeadScore): { bg: string; text: string; dot: string } {
  switch (score) {
    case 'hot': return { bg: 'bg-red-100', text: 'text-red-700', dot: 'bg-red-500' };
    case 'warm': return { bg: 'bg-amber-100', text: 'text-amber-700', dot: 'bg-amber-500' };
    case 'cold': return { bg: 'bg-sky-100', text: 'text-sky-700', dot: 'bg-sky-500' };
  }
}

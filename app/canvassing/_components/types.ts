// Canvas Deed types (matching Firebase collection)

export interface DeedOwner {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  age: number;
  dateOfBirth: Date;
}

export interface CanvasDeed {
  id: string;
  deedNumber: string;
  address: string;
  suburb: string;
  city: string;
  propertyType: 'house' | 'apartment' | 'townhouse';
  erfSize: number;
  bedrooms: number;
  bathrooms: number;
  lastSoldDate: Date;
  lastSoldPrice: number;
  estimatedValue: number;
  owner: DeedOwner;
  createdAt: Date;
  isAvailable: boolean;
}

export interface Agent {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  agencyName: string;
  officeName: string;
  credits: number;
  createdAt: Date;
}

export interface Purchase {
  id: string;
  agentId: string;
  deedId: string;
  contactId: string;
  creditSpent: number;
  purchasedAt: Date;
}

export interface Filters {
  searchMode: 'address' | 'suburb';
  addressQuery: string;
  selectedSuburbs: string[];
  propertyType: 'all' | 'house' | 'apartment' | 'townhouse';
  lastSoldPeriod: 'all' | '2' | '5' | '10' | '10+';
  ownerAgeMin: number | null;
  ownerAgeMax: number | null;
}

export interface Suburb {
  id: string;
  name: string;
  city: string;
}

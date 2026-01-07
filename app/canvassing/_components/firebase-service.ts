// Firebase service for Canvassing

import { 
  collection, 
  query, 
  where, 
  getDocs, 
  doc, 
  getDoc,
  updateDoc,
  addDoc,
  Timestamp,
  orderBy
} from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { CanvasDeed, Agent, Purchase, Filters } from './types';

// Convert Firestore timestamp to Date
function toDate(timestamp: any): Date {
  if (timestamp instanceof Timestamp) {
    return timestamp.toDate();
  }
  if (timestamp?.seconds) {
    return new Date(timestamp.seconds * 1000);
  }
  return new Date(timestamp);
}

// Convert Firestore document to CanvasDeed
function docToCanvasDeed(doc: any): CanvasDeed {
  const data = doc.data();
  return {
    id: doc.id,
    deedNumber: data.deedNumber,
    address: data.address,
    suburb: data.suburb,
    city: data.city,
    propertyType: data.propertyType,
    erfSize: data.erfSize,
    bedrooms: data.bedrooms,
    bathrooms: data.bathrooms,
    lastSoldDate: toDate(data.lastSoldDate),
    lastSoldPrice: data.lastSoldPrice,
    estimatedValue: data.estimatedValue,
    owner: {
      ...data.owner,
      dateOfBirth: toDate(data.owner.dateOfBirth),
    },
    createdAt: toDate(data.createdAt),
    isAvailable: data.isAvailable,
  };
}

// Get all unique suburbs from canvas_deeds
export async function getSuburbs(): Promise<{ name: string; city: string }[]> {
  const deedsRef = collection(db, 'canvas_deeds');
  const snapshot = await getDocs(deedsRef);
  
  const suburbMap = new Map<string, string>();
  snapshot.docs.forEach(doc => {
    const data = doc.data();
    if (!suburbMap.has(data.suburb)) {
      suburbMap.set(data.suburb, data.city);
    }
  });
  
  return Array.from(suburbMap.entries())
    .map(([name, city]) => ({ name, city }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

// Get agent by ID
export async function getAgent(agentId: string): Promise<Agent | null> {
  const agentRef = doc(db, 'agents', agentId);
  const snapshot = await getDoc(agentRef);
  
  if (!snapshot.exists()) return null;
  
  const data = snapshot.data();
  return {
    id: snapshot.id,
    firstName: data.firstName,
    lastName: data.lastName,
    email: data.email,
    phone: data.phone,
    agencyName: data.agencyName,
    officeName: data.officeName,
    credits: data.credits,
    createdAt: toDate(data.createdAt),
  };
}

// Get agent's purchases from last 2 years
export async function getAgentPurchases(agentId: string): Promise<string[]> {
  const twoYearsAgo = new Date();
  twoYearsAgo.setFullYear(twoYearsAgo.getFullYear() - 2);
  
  const purchasesRef = collection(db, 'purchases');
  const q = query(
    purchasesRef,
    where('agentId', '==', agentId),
    where('purchasedAt', '>=', Timestamp.fromDate(twoYearsAgo))
  );
  
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => doc.data().deedId);
}

// Search canvas deeds with filters
export async function searchCanvasDeeds(
  filters: Filters,
  excludeDeedIds: string[] = []
): Promise<CanvasDeed[]> {
  const deedsRef = collection(db, 'canvas_deeds');
  let q = query(deedsRef, where('isAvailable', '==', true));
  
  // Suburb filter (Firestore can handle 'in' with up to 30 values)
  if (filters.searchMode === 'suburb' && filters.selectedSuburbs.length > 0) {
    q = query(q, where('suburb', 'in', filters.selectedSuburbs));
  }
  
  // Property type filter
  if (filters.propertyType !== 'all') {
    q = query(q, where('propertyType', '==', filters.propertyType));
  }
  
  const snapshot = await getDocs(q);
  let deeds = snapshot.docs.map(docToCanvasDeed);
  
  // Filter out already purchased deeds
  if (excludeDeedIds.length > 0) {
    deeds = deeds.filter(deed => !excludeDeedIds.includes(deed.id));
  }
  
  // Address search (client-side filtering)
  if (filters.searchMode === 'address' && filters.addressQuery) {
    const queryLower = filters.addressQuery.toLowerCase();
    deeds = deeds.filter(deed => 
      deed.address.toLowerCase().includes(queryLower) ||
      deed.suburb.toLowerCase().includes(queryLower)
    );
  }
  
  // Last sold period filter (client-side)
  if (filters.lastSoldPeriod !== 'all') {
    const now = new Date();
    deeds = deeds.filter(deed => {
      const yearsSinceSold = (now.getTime() - deed.lastSoldDate.getTime()) / (1000 * 60 * 60 * 24 * 365);
      
      switch (filters.lastSoldPeriod) {
        case '2': return yearsSinceSold < 2;
        case '5': return yearsSinceSold >= 2 && yearsSinceSold < 5;
        case '10': return yearsSinceSold >= 5 && yearsSinceSold < 10;
        case '10+': return yearsSinceSold >= 10;
        default: return true;
      }
    });
  }
  
  // Owner age filter (client-side)
  if (filters.ownerAgeMin !== null) {
    deeds = deeds.filter(deed => deed.owner.age >= filters.ownerAgeMin!);
  }
  if (filters.ownerAgeMax !== null) {
    deeds = deeds.filter(deed => deed.owner.age <= filters.ownerAgeMax!);
  }
  
  return deeds;
}

// Purchase deeds and create contacts
export async function purchaseDeeds(
  agentId: string,
  deeds: CanvasDeed[]
): Promise<{ success: boolean; contactIds: string[]; error?: string }> {
  try {
    // Get current agent credits
    const agent = await getAgent(agentId);
    if (!agent) {
      return { success: false, contactIds: [], error: 'Agent not found' };
    }
    
    if (agent.credits < deeds.length) {
      return { success: false, contactIds: [], error: 'Not enough credits' };
    }
    
    const contactIds: string[] = [];
    const purchaseIds: string[] = [];
    
    // Create contacts and purchases for each deed
    for (const deed of deeds) {
      // Create contact
      const contactRef = await addDoc(collection(db, 'contacts'), {
        agentId,
        deedId: deed.id,
        deedNumber: deed.deedNumber,
        
        // Property details
        address: deed.address,
        suburb: deed.suburb,
        city: deed.city,
        propertyType: deed.propertyType,
        erfSize: deed.erfSize,
        bedrooms: deed.bedrooms,
        bathrooms: deed.bathrooms,
        lastSoldDate: Timestamp.fromDate(deed.lastSoldDate),
        lastSoldPrice: deed.lastSoldPrice,
        estimatedValue: deed.estimatedValue,
        
        // Owner details
        firstName: deed.owner.firstName,
        lastName: deed.owner.lastName,
        phone: deed.owner.phone,
        email: deed.owner.email,
        age: deed.owner.age,
        dateOfBirth: Timestamp.fromDate(deed.owner.dateOfBirth),
        
        // Lead management
        leadType: 'seller', // Canvassing leads are sellers
        stage: 'new_inquiry',
        score: 'warm',
        isActive: true,
        hasBeenContacted: false,
        
        // Dates
        purchasedAt: Timestamp.now(),
        lastContactedAt: null,
        createdAt: Timestamp.now(),
      });
      
      contactIds.push(contactRef.id);
      
      // Create purchase record
      const purchaseRef = await addDoc(collection(db, 'purchases'), {
        agentId,
        deedId: deed.id,
        contactId: contactRef.id,
        creditSpent: 1,
        purchasedAt: Timestamp.now(),
      });
      
      purchaseIds.push(purchaseRef.id);
    }
    
    // Deduct credits from agent
    const agentRef = doc(db, 'agents', agentId);
    await updateDoc(agentRef, {
      credits: agent.credits - deeds.length,
    });
    
    return { success: true, contactIds };
    
  } catch (error) {
    console.error('Purchase failed:', error);
    return { success: false, contactIds: [], error: 'Purchase failed' };
  }
}

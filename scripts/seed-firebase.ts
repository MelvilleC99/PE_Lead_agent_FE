/**
 * Firebase Seed Script
 * 
 * This script creates the initial collections and mock data:
 * 1. agents - Creates agent "James Smith" with 50 credits
 * 2. canvas_deeds - Creates 15 property listings (5 per suburb)
 * 
 * Run with: npx tsx scripts/seed-firebase.ts
 */

import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore, Timestamp } from 'firebase-admin/firestore';
import * as dotenv from 'dotenv';

// Load environment variables
dotenv.config({ path: '.env' });

// Initialize Firebase Admin
const app = initializeApp({
  credential: cert({
    projectId: process.env.FIREBASE_PROJECT_ID,
    clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
    privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
  }),
});

const db = getFirestore(app);

// ============================================
// AGENT DATA
// ============================================
const agentData = {
  id: 'agent_001',
  firstName: 'James',
  lastName: 'Smith',
  email: 'james.smith@propertyengine.co.za',
  phone: '082 555 1234',
  agencyName: 'Property Engine',
  officeName: 'PE Cape Town',
  credits: 50,
  createdAt: Timestamp.now(),
};

// ============================================
// CANVAS DEEDS DATA (15 properties)
// ============================================

// Helper to generate random date in past (2-15 years ago)
function randomPastDate(minYears: number, maxYears: number): Date {
  const now = new Date();
  const yearsAgo = minYears + Math.random() * (maxYears - minYears);
  const pastDate = new Date(now.getTime() - yearsAgo * 365 * 24 * 60 * 60 * 1000);
  return pastDate;
}

// Generate birth date for specific age
function birthDateForAge(age: number): Date {
  const now = new Date();
  return new Date(now.getFullYear() - age, Math.floor(Math.random() * 12), Math.floor(1 + Math.random() * 28));
}

const canvasDeeds = [
  // ============================================
  // GARDENS (5 properties) - R2.5M to R8M
  // ============================================
  {
    id: 'deed_001',
    deedNumber: 'T12345/2018',
    address: '15 Montrose Avenue',
    suburb: 'Gardens',
    city: 'Cape Town',
    propertyType: 'apartment',
    erfSize: 85,
    bedrooms: 2,
    bathrooms: 1,
    lastSoldDate: randomPastDate(3, 8),
    lastSoldPrice: 2500000,
    estimatedValue: 2950000,
    owner: {
      firstName: 'Michelle',
      lastName: 'van Niekerk',
      phone: '082 334 5567',
      email: 'michelle.vn@gmail.com',
      age: 34,
      dateOfBirth: birthDateForAge(34),
    },
  },
  {
    id: 'deed_002',
    deedNumber: 'T23456/2015',
    address: '42 Hatfield Street',
    suburb: 'Gardens',
    city: 'Cape Town',
    propertyType: 'house',
    erfSize: 450,
    bedrooms: 4,
    bathrooms: 2,
    lastSoldDate: randomPastDate(8, 12),
    lastSoldPrice: 5800000,
    estimatedValue: 7200000,
    owner: {
      firstName: 'Robert',
      lastName: 'Gillespie',
      phone: '083 221 4455',
      email: 'robert.g@mweb.co.za',
      age: 58,
      dateOfBirth: birthDateForAge(58),
    },
  },
  {
    id: 'deed_003',
    deedNumber: 'T34567/2019',
    address: '8 Mill Street',
    suburb: 'Gardens',
    city: 'Cape Town',
    propertyType: 'apartment',
    erfSize: 110,
    bedrooms: 3,
    bathrooms: 2,
    lastSoldDate: randomPastDate(2, 5),
    lastSoldPrice: 3200000,
    estimatedValue: 3650000,
    owner: {
      firstName: 'Amanda',
      lastName: 'Botha',
      phone: '076 889 2233',
      email: 'amanda.botha@outlook.com',
      age: 41,
      dateOfBirth: birthDateForAge(41),
    },
  },
  {
    id: 'deed_004',
    deedNumber: 'T45678/2012',
    address: '23 Upper Orange Street',
    suburb: 'Gardens',
    city: 'Cape Town',
    propertyType: 'house',
    erfSize: 620,
    bedrooms: 5,
    bathrooms: 3,
    lastSoldDate: randomPastDate(10, 14),
    lastSoldPrice: 6500000,
    estimatedValue: 8100000,
    owner: {
      firstName: 'Willem',
      lastName: 'Pretorius',
      phone: '082 776 3344',
      email: 'willem.pretorius@gmail.com',
      age: 66,
      dateOfBirth: birthDateForAge(66),
    },
  },
  {
    id: 'deed_005',
    deedNumber: 'T56789/2020',
    address: '31 Deer Park Drive',
    suburb: 'Gardens',
    city: 'Cape Town',
    propertyType: 'townhouse',
    erfSize: 180,
    bedrooms: 3,
    bathrooms: 2,
    lastSoldDate: randomPastDate(2, 4),
    lastSoldPrice: 4100000,
    estimatedValue: 4500000,
    owner: {
      firstName: 'Natasha',
      lastName: 'September',
      phone: '084 556 7788',
      email: 'natasha.sept@icloud.com',
      age: 38,
      dateOfBirth: birthDateForAge(38),
    },
  },

  // ============================================
  // VREDEHOEK (5 properties) - R3M to R10M
  // ============================================
  {
    id: 'deed_006',
    deedNumber: 'T67890/2017',
    address: '12 Derry Street',
    suburb: 'Vredehoek',
    city: 'Cape Town',
    propertyType: 'apartment',
    erfSize: 95,
    bedrooms: 2,
    bathrooms: 1,
    lastSoldDate: randomPastDate(5, 9),
    lastSoldPrice: 3000000,
    estimatedValue: 3600000,
    owner: {
      firstName: 'Craig',
      lastName: 'McDonald',
      phone: '083 445 6677',
      email: 'craig.mcdonald@yahoo.com',
      age: 45,
      dateOfBirth: birthDateForAge(45),
    },
  },
  {
    id: 'deed_007',
    deedNumber: 'T78901/2014',
    address: '28 Upper Maynard Street',
    suburb: 'Vredehoek',
    city: 'Cape Town',
    propertyType: 'house',
    erfSize: 520,
    bedrooms: 4,
    bathrooms: 2,
    lastSoldDate: randomPastDate(9, 13),
    lastSoldPrice: 7200000,
    estimatedValue: 9500000,
    owner: {
      firstName: 'Elizabeth',
      lastName: 'Krige',
      phone: '082 998 7766',
      email: 'liz.krige@gmail.com',
      age: 62,
      dateOfBirth: birthDateForAge(62),
    },
  },
  {
    id: 'deed_008',
    deedNumber: 'T89012/2018',
    address: '5 Exner Avenue',
    suburb: 'Vredehoek',
    city: 'Cape Town',
    propertyType: 'townhouse',
    erfSize: 200,
    bedrooms: 3,
    bathrooms: 2,
    lastSoldDate: randomPastDate(4, 7),
    lastSoldPrice: 4800000,
    estimatedValue: 5600000,
    owner: {
      firstName: 'Johan',
      lastName: 'Venter',
      phone: '076 223 4455',
      email: 'johan.venter@webmail.co.za',
      age: 52,
      dateOfBirth: birthDateForAge(52),
    },
  },
  {
    id: 'deed_009',
    deedNumber: 'T90123/2011',
    address: '17 Bertram Road',
    suburb: 'Vredehoek',
    city: 'Cape Town',
    propertyType: 'house',
    erfSize: 680,
    bedrooms: 5,
    bathrooms: 3,
    lastSoldDate: randomPastDate(12, 15),
    lastSoldPrice: 8500000,
    estimatedValue: 10200000,
    owner: {
      firstName: 'Patricia',
      lastName: 'van der Merwe',
      phone: '083 112 3344',
      email: 'patricia.vdm@telkomsa.net',
      age: 64,
      dateOfBirth: birthDateForAge(64),
    },
  },
  {
    id: 'deed_010',
    deedNumber: 'T01234/2021',
    address: '9 Thornhill Road',
    suburb: 'Vredehoek',
    city: 'Cape Town',
    propertyType: 'apartment',
    erfSize: 130,
    bedrooms: 3,
    bathrooms: 2,
    lastSoldDate: randomPastDate(2, 4),
    lastSoldPrice: 3800000,
    estimatedValue: 4200000,
    owner: {
      firstName: 'Daniel',
      lastName: 'Jacobs',
      phone: '084 667 8899',
      email: 'daniel.j@gmail.com',
      age: 36,
      dateOfBirth: birthDateForAge(36),
    },
  },

  // ============================================
  // SEA POINT (5 properties) - R3.5M to R12M
  // ============================================
  {
    id: 'deed_011',
    deedNumber: 'T12340/2016',
    address: '102 Beach Road',
    suburb: 'Sea Point',
    city: 'Cape Town',
    propertyType: 'apartment',
    erfSize: 75,
    bedrooms: 2,
    bathrooms: 1,
    lastSoldDate: randomPastDate(6, 10),
    lastSoldPrice: 3500000,
    estimatedValue: 4200000,
    owner: {
      firstName: 'Sandra',
      lastName: 'Meyer',
      phone: '082 556 7788',
      email: 'sandra.meyer@gmail.com',
      age: 48,
      dateOfBirth: birthDateForAge(48),
    },
  },
  {
    id: 'deed_012',
    deedNumber: 'T23450/2013',
    address: '45 Queens Road',
    suburb: 'Sea Point',
    city: 'Cape Town',
    propertyType: 'apartment',
    erfSize: 150,
    bedrooms: 3,
    bathrooms: 2,
    lastSoldDate: randomPastDate(9, 13),
    lastSoldPrice: 6200000,
    estimatedValue: 7800000,
    owner: {
      firstName: 'Mark',
      lastName: 'Thompson',
      phone: '083 334 5566',
      email: 'mark.t@icloud.com',
      age: 55,
      dateOfBirth: birthDateForAge(55),
    },
  },
  {
    id: 'deed_013',
    deedNumber: 'T34560/2019',
    address: '78 Main Road',
    suburb: 'Sea Point',
    city: 'Cape Town',
    propertyType: 'apartment',
    erfSize: 120,
    bedrooms: 3,
    bathrooms: 2,
    lastSoldDate: randomPastDate(3, 6),
    lastSoldPrice: 5500000,
    estimatedValue: 6200000,
    owner: {
      firstName: 'Lauren',
      lastName: 'Adams',
      phone: '076 998 7766',
      email: 'lauren.adams@outlook.com',
      age: 32,
      dateOfBirth: birthDateForAge(32),
    },
  },
  {
    id: 'deed_014',
    deedNumber: 'T45670/2010',
    address: '22 Clarens Road',
    suburb: 'Sea Point',
    city: 'Cape Town',
    propertyType: 'house',
    erfSize: 380,
    bedrooms: 4,
    bathrooms: 3,
    lastSoldDate: randomPastDate(12, 15),
    lastSoldPrice: 9800000,
    estimatedValue: 12000000,
    owner: {
      firstName: 'Anthony',
      lastName: 'Harris',
      phone: '082 223 4455',
      email: 'anthony.harris@gmail.com',
      age: 61,
      dateOfBirth: birthDateForAge(61),
    },
  },
  {
    id: 'deed_015',
    deedNumber: 'T56780/2017',
    address: '15 Arthur Road',
    suburb: 'Sea Point',
    city: 'Cape Town',
    propertyType: 'apartment',
    erfSize: 180,
    bedrooms: 4,
    bathrooms: 2,
    lastSoldDate: randomPastDate(5, 8),
    lastSoldPrice: 7500000,
    estimatedValue: 8900000,
    owner: {
      firstName: 'Catherine',
      lastName: 'Nel',
      phone: '084 112 3344',
      email: 'catherine.nel@mweb.co.za',
      age: 44,
      dateOfBirth: birthDateForAge(44),
    },
  },
];

// ============================================
// SEED FUNCTIONS
// ============================================

async function seedAgents() {
  console.log('🔄 Seeding agents collection...');
  
  const agentRef = db.collection('agents').doc(agentData.id);
  await agentRef.set(agentData);
  
  console.log(`✅ Created agent: ${agentData.firstName} ${agentData.lastName}`);
  console.log(`   - Agency: ${agentData.agencyName}`);
  console.log(`   - Office: ${agentData.officeName}`);
  console.log(`   - Credits: ${agentData.credits}`);
}

async function seedCanvasDeeds() {
  console.log('\n🔄 Seeding canvas_deeds collection...');
  
  const batch = db.batch();
  
  for (const deed of canvasDeeds) {
    const deedRef = db.collection('canvas_deeds').doc(deed.id);
    
    // Convert dates to Timestamps
    const deedData = {
      ...deed,
      lastSoldDate: Timestamp.fromDate(deed.lastSoldDate),
      owner: {
        ...deed.owner,
        dateOfBirth: Timestamp.fromDate(deed.owner.dateOfBirth),
      },
      createdAt: Timestamp.now(),
      isAvailable: true,
    };
    
    batch.set(deedRef, deedData);
  }
  
  await batch.commit();
  
  console.log(`✅ Created ${canvasDeeds.length} canvas deeds:`);
  
  // Group by suburb for summary
  const suburbs = ['Gardens', 'Vredehoek', 'Sea Point'];
  for (const suburb of suburbs) {
    const count = canvasDeeds.filter(d => d.suburb === suburb).length;
    const prices = canvasDeeds
      .filter(d => d.suburb === suburb)
      .map(d => d.estimatedValue);
    const minPrice = Math.min(...prices);
    const maxPrice = Math.max(...prices);
    console.log(`   - ${suburb}: ${count} properties (R${(minPrice/1000000).toFixed(1)}M - R${(maxPrice/1000000).toFixed(1)}M)`);
  }
}

async function createEmptyCollections() {
  console.log('\n🔄 Creating empty collections (purchases, contacts)...');
  
  // Create a placeholder doc to initialize collections, then delete it
  // This ensures the collections exist in Firebase console
  
  const purchasesRef = db.collection('purchases').doc('_placeholder');
  await purchasesRef.set({ _placeholder: true, createdAt: Timestamp.now() });
  await purchasesRef.delete();
  console.log('✅ purchases collection initialized');
  
  const contactsRef = db.collection('contacts').doc('_placeholder');
  await contactsRef.set({ _placeholder: true, createdAt: Timestamp.now() });
  await contactsRef.delete();
  console.log('✅ contacts collection initialized');
}

// ============================================
// MAIN
// ============================================

async function main() {
  console.log('🚀 Starting Firebase seed...\n');
  console.log(`📦 Project: ${process.env.FIREBASE_PROJECT_ID}\n`);
  
  try {
    await seedAgents();
    await seedCanvasDeeds();
    await createEmptyCollections();
    
    console.log('\n✨ Seed completed successfully!');
    console.log('\nCollections created:');
    console.log('  - agents (1 document)');
    console.log('  - canvas_deeds (15 documents)');
    console.log('  - purchases (empty, ready for use)');
    console.log('  - contacts (empty, ready for use)');
    
  } catch (error) {
    console.error('\n❌ Seed failed:', error);
    process.exit(1);
  }
  
  process.exit(0);
}

main();

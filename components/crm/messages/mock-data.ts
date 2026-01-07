// Centralized Mock Data for Messages Component
// This structure mirrors what the database will return

export interface Message {
  id: string;
  lead_id: string;
  lead_name: string;
  property_id: string;
  property_address: string;
  platform: 'whatsapp' | 'email';
  content: string;
  direction: 'inbound' | 'outbound';
  status: 'sent' | 'delivered' | 'read';
  sent_at: string;
}

export interface Conversation {
  lead_id: string;
  lead_name: string;
  property_id: string;
  property_address: string;
  last_message: string;
  last_message_at: string;
  unread_count: number;
  platform: 'whatsapp' | 'email';
  follow_up_priority?: 'urgent' | 'soon';
}

export interface Property {
  property_id: string;
  property_address: string;
  conversation_count: number;
  last_message_at: string;
  unread_count: number;
  leads: {
    lead_id: string;
    lead_name: string;
    message_count: number;
  }[];
}

// All messages in the system
export const allMessages: Message[] = [
  // John Smith - 123 Maple Ave (WhatsApp conversation with multiple messages)
  {
    id: 'msg_1',
    lead_id: 'lead_john',
    lead_name: 'John Smith',
    property_id: 'prop_maple',
    property_address: '123 Maple Ave',
    platform: 'whatsapp',
    content: 'Hi, I saw your listing for 123 Maple Ave. Is it still available?',
    direction: 'inbound',
    status: 'read',
    sent_at: '2024-11-14T10:30:00Z',
  },
  {
    id: 'msg_2',
    lead_id: 'lead_john',
    lead_name: 'John Smith',
    property_id: 'prop_maple',
    property_address: '123 Maple Ave',
    platform: 'whatsapp',
    content: 'Yes! The property is still available. Would you like to schedule a viewing?',
    direction: 'outbound',
    status: 'read',
    sent_at: '2024-11-14T11:00:00Z',
  },
  {
    id: 'msg_3',
    lead_id: 'lead_john',
    lead_name: 'John Smith',
    property_id: 'prop_maple',
    property_address: '123 Maple Ave',
    platform: 'whatsapp',
    content: 'That would be great! I\'m available this weekend.',
    direction: 'inbound',
    status: 'read',
    sent_at: '2024-11-14T11:15:00Z',
  },
  {
    id: 'msg_4',
    lead_id: 'lead_john',
    lead_name: 'John Smith',
    property_id: 'prop_maple',
    property_address: '123 Maple Ave',
    platform: 'whatsapp',
    content: 'Perfect! I\'ll send you a confirmation email with the details.',
    direction: 'outbound',
    status: 'delivered',
    sent_at: '2024-11-14T11:30:00Z',
  },
  {
    id: 'msg_5',
    lead_id: 'lead_john',
    lead_name: 'John Smith',
    property_id: 'prop_maple',
    property_address: '123 Maple Ave',
    platform: 'email',
    content: 'Your viewing is confirmed for Saturday at 2 PM. Looking forward to showing you the property!',
    direction: 'outbound',
    status: 'read',
    sent_at: '2024-11-14T12:00:00Z',
  },
  {
    id: 'msg_6',
    lead_id: 'lead_john',
    lead_name: 'John Smith',
    property_id: 'prop_maple',
    property_address: '123 Maple Ave',
    platform: 'whatsapp',
    content: 'When can I view the property?',
    direction: 'inbound',
    status: 'read',
    sent_at: '2024-11-15T14:30:00Z',
  },

  // Sarah Jones - 456 Oak St (Email conversation)
  {
    id: 'msg_7',
    lead_id: 'lead_sarah',
    lead_name: 'Sarah Jones',
    property_id: 'prop_oak',
    property_address: '456 Oak Street',
    platform: 'email',
    content: 'I\'m interested in the property at 456 Oak Street. Can you provide more details about the asking price and neighborhood?',
    direction: 'inbound',
    status: 'read',
    sent_at: '2024-11-13T09:00:00Z',
  },
  {
    id: 'msg_8',
    lead_id: 'lead_sarah',
    lead_name: 'Sarah Jones',
    property_id: 'prop_oak',
    property_address: '456 Oak Street',
    platform: 'email',
    content: 'Thank you for your inquiry! The asking price is $1.8M. The property is in a great neighborhood with excellent schools nearby. Would you like to schedule a viewing?',
    direction: 'outbound',
    status: 'read',
    sent_at: '2024-11-13T10:30:00Z',
  },
  {
    id: 'msg_9',
    lead_id: 'lead_sarah',
    lead_name: 'Sarah Jones',
    property_id: 'prop_oak',
    property_address: '456 Oak Street',
    platform: 'email',
    content: 'Thank you for the information! I\'ll discuss with my family and get back to you.',
    direction: 'inbound',
    status: 'read',
    sent_at: '2024-11-14T16:20:00Z',
  },

  // Michael Chen - 789 Pine Rd (WhatsApp, needs follow-up)
  {
    id: 'msg_10',
    lead_id: 'lead_michael',
    lead_name: 'Michael Chen',
    property_id: 'prop_pine',
    property_address: '789 Pine Road',
    platform: 'whatsapp',
    content: 'Is the price negotiable?',
    direction: 'inbound',
    status: 'read',
    sent_at: '2024-11-15T09:15:00Z',
  },

  // Emma Williams - 123 Maple Ave (Another inquiry on same property)
  {
    id: 'msg_11',
    lead_id: 'lead_emma',
    lead_name: 'Emma Williams',
    property_id: 'prop_maple',
    property_address: '123 Maple Ave',
    platform: 'email',
    content: 'I noticed this property has been on the market for a while. Is there room for negotiation on the price?',
    direction: 'inbound',
    status: 'read',
    sent_at: '2024-11-12T14:00:00Z',
  },
  {
    id: 'msg_12',
    lead_id: 'lead_emma',
    lead_name: 'Emma Williams',
    property_id: 'prop_maple',
    property_address: '123 Maple Ave',
    platform: 'email',
    content: 'The seller is motivated and open to reasonable offers. Would you like to schedule a viewing first?',
    direction: 'outbound',
    status: 'read',
    sent_at: '2024-11-12T15:30:00Z',
  },
];

// Conversations for Lead View (grouped by lead)
export const conversations: Conversation[] = [
  {
    lead_id: 'lead_john',
    lead_name: 'John Smith',
    property_id: 'prop_maple',
    property_address: '123 Maple Ave',
    last_message: 'When can I view the property?',
    last_message_at: '2024-11-15T14:30:00Z',
    unread_count: 2,
    platform: 'whatsapp',
    follow_up_priority: 'urgent',
  },
  {
    lead_id: 'lead_sarah',
    lead_name: 'Sarah Jones',
    property_id: 'prop_oak',
    property_address: '456 Oak Street',
    last_message: 'Thank you for the information!',
    last_message_at: '2024-11-14T16:20:00Z',
    unread_count: 0,
    platform: 'email',
    follow_up_priority: 'soon',
  },
  {
    lead_id: 'lead_michael',
    lead_name: 'Michael Chen',
    property_id: 'prop_pine',
    property_address: '789 Pine Road',
    last_message: 'Is the price negotiable?',
    last_message_at: '2024-11-15T09:15:00Z',
    unread_count: 1,
    platform: 'whatsapp',
    follow_up_priority: 'urgent',
  },
  {
    lead_id: 'lead_emma',
    lead_name: 'Emma Williams',
    property_id: 'prop_maple',
    property_address: '123 Maple Ave',
    last_message: 'The seller is motivated...',
    last_message_at: '2024-11-12T15:30:00Z',
    unread_count: 0,
    platform: 'email',
  },
];

// Properties for Property View (grouped by property)
export const properties: Property[] = [
  {
    property_id: 'prop_maple',
    property_address: '123 Maple Ave',
    conversation_count: 2,
    last_message_at: '2024-11-15T14:30:00Z',
    unread_count: 2,
    leads: [
      { lead_id: 'lead_john', lead_name: 'John Smith', message_count: 6 },
      { lead_id: 'lead_emma', lead_name: 'Emma Williams', message_count: 2 },
    ],
  },
  {
    property_id: 'prop_oak',
    property_address: '456 Oak Street',
    conversation_count: 1,
    last_message_at: '2024-11-14T16:20:00Z',
    unread_count: 0,
    leads: [
      { lead_id: 'lead_sarah', lead_name: 'Sarah Jones', message_count: 3 },
    ],
  },
  {
    property_id: 'prop_pine',
    property_address: '789 Pine Road',
    conversation_count: 1,
    last_message_at: '2024-11-15T09:15:00Z',
    unread_count: 1,
    leads: [
      { lead_id: 'lead_michael', lead_name: 'Michael Chen', message_count: 1 },
    ],
  },
];

// Helper function to get messages for a specific lead
export const getMessagesForLead = (leadId: string): Message[] => {
  return allMessages.filter(msg => msg.lead_id === leadId);
};

// Helper function to get messages for a specific property
export const getMessagesForProperty = (propertyId: string): Message[] => {
  return allMessages.filter(msg => msg.property_id === propertyId);
};

// Helper function to get messages for a specific lead on a specific property
export const getMessagesForLeadAndProperty = (leadId: string, propertyId: string): Message[] => {
  return allMessages.filter(msg => msg.lead_id === leadId && msg.property_id === propertyId);
};

// Helper function to get conversation summary for a lead
export const getConversationForLead = (leadId: string): Conversation | undefined => {
  return conversations.find(conv => conv.lead_id === leadId);
};

// Helper function to get property details
export const getPropertyDetails = (propertyId: string): Property | undefined => {
  return properties.find(prop => prop.property_id === propertyId);
};

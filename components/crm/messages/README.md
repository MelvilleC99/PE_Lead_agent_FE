# Messages Component

## Overview
Unified communication hub for WhatsApp and Email messages.

## Views
- **Lead Level** (default): All messages for a specific contact
- **Property Level**: All messages grouped by contact for a property

## Components Structure

### messages-tab.tsx
Main container component that orchestrates the entire messages view.
- Manages view state (Lead/Property level)
- Handles platform filter (All/WhatsApp/Email)
- Manages selected contact/property

### contact-list.tsx
Left sidebar showing contacts or properties based on current view.
- Search functionality
- Follow-up flags (🔴 urgent, 🟡 soon)
- Unread indicators
- Platform icons
- Responsive: Full screen on mobile, sidebar on desktop

### conversation-view.tsx
Message thread display for selected contact/property.
- Shows WhatsApp + Email merged timeline
- Platform indicators per message
- Read/delivery status
- Direction indicators (sent/received)
- Timestamp formatting

### message-input.tsx
Compose area at bottom of conversation.
- Text input with auto-resize
- Template insertion button
- Send button
- Character count (for SMS later)

### template-picker.tsx
Modal/drawer for template selection.
- List personal templates by category
- Preview template content
- Variable substitution preview
- Insert or edit before sending

### view-switcher.tsx
Toggle between Lead and Property level views.
- Dropdown or segmented control
- Shows current view mode
- Quick switch between modes

### platform-filter.tsx
Filter messages by communication platform.
- Buttons: All | WhatsApp | Email
- Active state indication
- Counts per platform (optional)

## Database Requirements

### Tables Needed

#### messages
```sql
CREATE TABLE messages (
  id UUID PRIMARY KEY,
  lead_id UUID REFERENCES leads(id),
  property_id UUID REFERENCES properties(id), -- nullable
  platform VARCHAR(20) CHECK (platform IN ('whatsapp', 'email')),
  content TEXT NOT NULL,
  direction VARCHAR(10) CHECK (direction IN ('inbound', 'outbound')),
  status VARCHAR(20) CHECK (status IN ('sent', 'delivered', 'read', 'failed')),
  sent_at TIMESTAMP NOT NULL,
  read_at TIMESTAMP,
  metadata JSONB, -- for attachments, etc.
  created_at TIMESTAMP DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_messages_lead_id ON messages(lead_id);
CREATE INDEX idx_messages_property_id ON messages(property_id);
CREATE INDEX idx_messages_sent_at ON messages(sent_at DESC);
CREATE INDEX idx_messages_platform ON messages(platform);
```

#### message_templates
```sql
CREATE TABLE message_templates (
  id UUID PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  category VARCHAR(100),
  content TEXT NOT NULL,
  variables JSONB, -- array of variable names like ['name', 'property']
  platform VARCHAR(20), -- which platform this template is for
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

#### leads (assuming exists)
```sql
-- Required columns in leads table:
- id UUID PRIMARY KEY
- name VARCHAR(255)
- phone VARCHAR(50)
- email VARCHAR(255)
- last_contact_at TIMESTAMP
- follow_up_priority VARCHAR(20) -- 'urgent', 'soon', 'normal'
```

#### properties (assuming exists)
```sql
-- Required columns in properties table:
- id UUID PRIMARY KEY
- address VARCHAR(500)
- status VARCHAR(50)
```

## API Endpoints Needed

### Messages

**GET /api/messages**
Get messages for a lead or property.
```typescript
Query params:
- lead_id?: string
- property_id?: string
- platform?: 'whatsapp' | 'email' | 'all'
- limit?: number (default 50)
- offset?: number (default 0)
- before?: timestamp (for pagination)

Response:
{
  messages: Message[],
  total: number,
  hasMore: boolean
}
```

**POST /api/messages**
Send a new message.
```typescript
Body:
{
  lead_id: string,
  property_id?: string,
  platform: 'whatsapp' | 'email',
  content: string,
  template_id?: string
}

Response:
{
  success: boolean,
  message_id: string,
  status: 'sent' | 'failed'
}
```

**GET /api/messages/conversations**
Get list of conversations (contacts with messages).
```typescript
Query params:
- search?: string
- platform?: 'whatsapp' | 'email' | 'all'
- has_unread?: boolean
- follow_up_priority?: 'urgent' | 'soon'

Response:
{
  conversations: Array<{
    lead_id: string,
    lead_name: string,
    last_message: string,
    last_message_at: timestamp,
    unread_count: number,
    platform: string,
    follow_up_priority?: string
  }>
}
```

### Templates

**GET /api/templates**
Get all personal message templates.
```typescript
Query params:
- category?: string
- platform?: 'whatsapp' | 'email'

Response:
{
  templates: Template[]
}
```

**POST /api/templates**
Create a new template.
```typescript
Body:
{
  name: string,
  category: string,
  content: string,
  variables: string[], // ['name', 'property', 'date']
  platform?: string
}

Response:
{
  success: boolean,
  template_id: string
}
```

**PUT /api/templates/:id**
Update a template.

**DELETE /api/templates/:id**
Delete a template.

## External Services

### WhatsApp Backend API
```typescript
Base URL: [TO BE CONFIGURED]

Endpoints to integrate:
- POST /send - Send WhatsApp message
- GET /messages - Retrieve message history
- Webhook endpoint - Receive incoming messages
- GET /status/:message_id - Check delivery status

Required headers:
- Authorization: Bearer [token]
- Content-Type: application/json
```

### Email Service
```typescript
Provider: [TBD - SendGrid / AWS SES / Resend]

Configuration needed:
- API Key
- Sender email/domain
- Webhook for incoming emails
- Template support
```

## State Management

### Component State
```typescript
interface MessagesState {
  viewMode: 'lead' | 'property';
  platformFilter: 'all' | 'whatsapp' | 'email';
  selectedLeadId: string | null;
  selectedPropertyId: string | null;
  messages: Message[];
  conversations: Conversation[];
  templates: Template[];
  isLoadingMessages: boolean;
  isLoadingSend: boolean;
}
```

### Types
```typescript
interface Message {
  id: string;
  lead_id: string;
  lead_name: string;
  property_id?: string;
  property_address?: string;
  platform: 'whatsapp' | 'email';
  content: string;
  direction: 'inbound' | 'outbound';
  status: 'sent' | 'delivered' | 'read' | 'failed';
  sent_at: string;
  read_at?: string;
  metadata?: any;
}

interface Template {
  id: string;
  name: string;
  category: string;
  content: string;
  variables: string[];
  platform?: string;
}

interface Conversation {
  lead_id: string;
  lead_name: string;
  property_id?: string;
  property_address?: string;
  last_message: string;
  last_message_at: string;
  unread_count: number;
  platform: 'whatsapp' | 'email';
  follow_up_priority?: 'urgent' | 'soon';
}
```

## Follow-up Flag Logic

### Auto-flagging Rules
```typescript
// Urgent (🔴)
- Unanswered question > 3 days
- Viewing request not confirmed within 24hrs
- Offer submitted, no response in 48hrs

// Soon (🟡)
- No contact in 7 days with active lead
- Viewed property, no follow-up in 5 days
- Interest expressed, no viewing scheduled

// Implementation
const calculateFollowUpPriority = (lastMessageAt: Date, hasQuestion: boolean, context: string) => {
  const daysSince = getDaysSince(lastMessageAt);
  
  if (hasQuestion && daysSince > 3) return 'urgent';
  if (context === 'viewing_request' && daysSince > 1) return 'urgent';
  if (context === 'offer' && daysSince > 2) return 'urgent';
  if (daysSince > 7) return 'soon';
  
  return 'normal';
}
```

## Variable Substitution

### How Templates Work
```typescript
// Template content:
"Hi {{name}}, thanks for your interest in {{property}}. When works for you?"

// Variables filled:
{
  name: "John Smith",
  property: "123 Maple Ave"
}

// Result:
"Hi John Smith, thanks for your interest in 123 Maple Ave. When works for you?"

// Common variables:
- {{name}} - Lead/contact name
- {{property}} - Property address
- {{date}} - Viewing/meeting date
- {{time}} - Viewing/meeting time
- {{price}} - Property price
- {{agent_name}} - Your name
```

## Mobile Considerations

### Responsive Behavior
- **Desktop**: Split view (contact list + conversation)
- **Mobile**: Full screen views
  - Contact list view (default)
  - Tap contact → Full screen conversation
  - Back button returns to list

### Touch Interactions
- Swipe on message for quick actions (later)
- Pull to refresh conversation
- Long press for message options

## Future Enhancements
- [ ] SMS platform support
- [ ] Phone call logging
- [ ] Voice notes
- [ ] File attachments
- [ ] Message reactions
- [ ] Scheduled messages
- [ ] AI-suggested replies
- [ ] Conversation analytics
- [ ] Export conversations
- [ ] Multi-select for bulk actions

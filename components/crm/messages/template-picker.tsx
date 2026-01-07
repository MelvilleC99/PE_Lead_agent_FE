'use client';

import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Search } from 'lucide-react';
import { useState } from 'react';

interface Template {
  id: string;
  name: string;
  category: string;
  content: string;
  variables: string[];
}

interface TemplatePickerProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (content: string) => void;
}

// Mock templates for development
const mockTemplates: Template[] = [
  {
    id: 'tmpl_1',
    name: 'Viewing Request Response',
    category: 'Follow-up',
    content: 'Hi {{name}}, thanks for your interest in {{property}}. I\'d be happy to schedule a viewing. When works best for you?',
    variables: ['name', 'property'],
  },
  {
    id: 'tmpl_2',
    name: 'Viewing Confirmation',
    category: 'Confirmations',
    content: 'Your viewing for {{property}} is confirmed for {{date}} at {{time}}. See you then!',
    variables: ['property', 'date', 'time'],
  },
  {
    id: 'tmpl_3',
    name: 'Price Inquiry Response',
    category: 'Follow-up',
    content: 'The asking price for {{property}} is {{price}}. Would you like to schedule a viewing to see it in person?',
    variables: ['property', 'price'],
  },
  {
    id: 'tmpl_4',
    name: 'Follow-up After Viewing',
    category: 'Follow-up',
    content: 'Hi {{name}}, thank you for viewing {{property}} yesterday. Do you have any questions or would you like to make an offer?',
    variables: ['name', 'property'],
  },
  {
    id: 'tmpl_5',
    name: 'General Availability',
    category: 'Inquiries',
    content: 'Yes, {{property}} is still available! Would you like to know more about it or schedule a viewing?',
    variables: ['property'],
  },
];

export default function TemplatePicker({ isOpen, onClose, onSelect }: TemplatePickerProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null);

  // Filter templates based on search
  const filteredTemplates = mockTemplates.filter(tmpl =>
    tmpl.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    tmpl.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    tmpl.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Group templates by category
  const groupedTemplates = filteredTemplates.reduce((acc, tmpl) => {
    if (!acc[tmpl.category]) acc[tmpl.category] = [];
    acc[tmpl.category].push(tmpl);
    return acc;
  }, {} as Record<string, Template[]>);

  const handleInsert = () => {
    if (selectedTemplate) {
      // TODO: Replace variables with actual data
      let content = selectedTemplate.content;
      
      // For now, just insert the template with placeholders
      // Later, we'll replace {{name}}, {{property}}, etc. with real data
      onSelect(content);
      setSelectedTemplate(null);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[80vh]">
        <DialogHeader>
          <DialogTitle>Select a Template</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={18} />
            <Input
              type="text"
              placeholder="Search templates..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Template List */}
          <ScrollArea className="h-[400px] pr-4">
            {Object.keys(groupedTemplates).length === 0 ? (
              <div className="text-center text-muted-foreground py-8">
                No templates found
              </div>
            ) : (
              <div className="space-y-6">
                {Object.entries(groupedTemplates).map(([category, templates]) => (
                  <div key={category}>
                    <h4 className="font-semibold text-sm mb-2 text-muted-foreground uppercase tracking-wide">
                      {category}
                    </h4>
                    <div className="space-y-2">
                      {templates.map((template) => {
                        const isSelected = selectedTemplate?.id === template.id;
                        
                        return (
                          <button
                            key={template.id}
                            onClick={() => setSelectedTemplate(template)}
                            className={`
                              w-full text-left p-3 rounded-lg border transition-colors
                              ${isSelected 
                                ? 'border-primary bg-primary/5' 
                                : 'border-border hover:border-primary/50 hover:bg-muted/50'
                              }
                            `}
                          >
                            <div className="font-medium mb-1">{template.name}</div>
                            <p className="text-sm text-muted-foreground line-clamp-2">
                              {template.content}
                            </p>
                            {template.variables.length > 0 && (
                              <div className="flex gap-1 mt-2">
                                {template.variables.map((v) => (
                                  <span
                                    key={v}
                                    className="text-xs bg-muted px-2 py-0.5 rounded"
                                  >
                                    {v}
                                  </span>
                                ))}
                              </div>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </ScrollArea>

          {/* Actions */}
          <div className="flex justify-end gap-2 pt-4 border-t">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button 
              onClick={handleInsert}
              disabled={!selectedTemplate}
            >
              Insert Template
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

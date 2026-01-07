'use client';

import { useState } from 'react';
import { Send, FileText, Bold, Italic, Link, List, ListOrdered, Smile } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import TemplatePicker from './template-picker';

interface MessageInputProps {
  conversationId: string;
}

export default function MessageInput({ conversationId }: MessageInputProps) {
  const [message, setMessage] = useState('');
  const [showTemplatePicker, setShowTemplatePicker] = useState(false);

  const handleSend = () => {
    if (!message.trim()) return;
    
    // TODO: Send message via API
    console.log('Sending message:', message);
    
    setMessage('');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleTemplateSelect = (templateContent: string) => {
    setMessage(templateContent);
    setShowTemplatePicker(false);
  };

  // Format text helpers
  const wrapText = (before: string, after: string) => {
    const textarea = document.querySelector('textarea');
    if (!textarea) return;
    
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selectedText = message.substring(start, end);
    const newText = message.substring(0, start) + before + selectedText + after + message.substring(end);
    
    setMessage(newText);
    
    // Restore cursor position
    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(start + before.length, end + before.length);
    }, 0);
  };

  const formatBold = () => wrapText('*', '*');
  const formatItalic = () => wrapText('_', '_');
  const insertBullet = () => {
    const textarea = document.querySelector('textarea');
    if (!textarea) return;
    const start = textarea.selectionStart;
    const beforeCursor = message.substring(0, start);
    const afterCursor = message.substring(start);
    const needsNewLine = beforeCursor.length > 0 && !beforeCursor.endsWith('\n');
    setMessage(beforeCursor + (needsNewLine ? '\n' : '') + '• ' + afterCursor);
  };

  return (
    <>
      <div className="border-t border-border bg-background">
        {/* Formatting toolbar */}
        <div className="flex items-center gap-1 px-4 pt-3 pb-2 border-b border-border/50">
          <Button
            variant="ghost"
            size="sm"
            onClick={formatBold}
            title="Bold"
            className="h-8 px-2"
          >
            <Bold size={16} />
          </Button>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={formatItalic}
            title="Italic"
            className="h-8 px-2"
          >
            <Italic size={16} />
          </Button>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={insertBullet}
            title="Bullet list"
            className="h-8 px-2"
          >
            <List size={16} />
          </Button>
          
          <div className="flex-1" />
          
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowTemplatePicker(true)}
            title="Use template"
            className="h-8 px-3 gap-2"
          >
            <FileText size={16} />
            <span className="text-sm">Template</span>
          </Button>
        </div>

        {/* Input area */}
        <div className="p-4">
          <div className="flex gap-2">
            <Textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="Type a message..."
              className="min-h-[60px] max-h-32 resize-none"
              rows={2}
            />
            
            <Button
              onClick={handleSend}
              disabled={!message.trim()}
              size="icon"
              className="h-[60px] w-[60px] flex-shrink-0"
            >
              <Send size={20} />
            </Button>
          </div>
          
          <p className="text-xs text-muted-foreground mt-2">
            Press Enter to send • Shift+Enter for new line
          </p>
        </div>
      </div>

      <TemplatePicker
        isOpen={showTemplatePicker}
        onClose={() => setShowTemplatePicker(false)}
        onSelect={handleTemplateSelect}
      />
    </>
  );
}

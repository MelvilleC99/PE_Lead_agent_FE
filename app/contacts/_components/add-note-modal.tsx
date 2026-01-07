'use client';

import { useState } from 'react';
import { X, Mic, MicOff, Square } from 'lucide-react';

interface AddNoteModalProps {
  contactName: string;
  onClose: () => void;
  onAdd: (note: { content: string; type: 'text' | 'voice'; voiceDuration?: number }) => void;
}

export default function AddNoteModal({ contactName, onClose, onAdd }: AddNoteModalProps) {
  const [content, setContent] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [hasVoiceNote, setHasVoiceNote] = useState(false);

  // Placeholder for voice recording
  const startRecording = () => {
    setIsRecording(true);
    setRecordingTime(0);
    setHasVoiceNote(false);
    
    // Simulate recording timer
    const interval = setInterval(() => {
      setRecordingTime(prev => prev + 1);
    }, 1000);
    
    // Store interval ID for cleanup (in real app, would use ref)
    (window as any).__recordingInterval = interval;
  };

  const stopRecording = () => {
    setIsRecording(false);
    setHasVoiceNote(true);
    
    // Clear interval
    if ((window as any).__recordingInterval) {
      clearInterval((window as any).__recordingInterval);
    }
    
    // In real app: stop MediaRecorder, get audio blob, upload to storage
    // For now, just set a placeholder content
    setContent(`[Voice note - ${formatTime(recordingTime)}]`);
  };

  const cancelRecording = () => {
    setIsRecording(false);
    setRecordingTime(0);
    setHasVoiceNote(false);
    
    if ((window as any).__recordingInterval) {
      clearInterval((window as any).__recordingInterval);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSubmit = () => {
    if (!content.trim() && !hasVoiceNote) return;
    
    onAdd({
      content: content.trim() || `Voice note - ${formatTime(recordingTime)}`,
      type: hasVoiceNote ? 'voice' : 'text',
      voiceDuration: hasVoiceNote ? recordingTime : undefined,
    });
  };

  return (
    <>
      <div className="fixed inset-0 bg-black/50 z-[60]" onClick={onClose} />
      <div className="fixed bottom-0 left-0 right-0 bg-card rounded-t-2xl z-[60] max-h-[85vh] flex flex-col">
        {/* Header */}
        <div className="px-4 py-4 border-b border-border flex items-center justify-between">
          <div>
            <h3 className="font-semibold">Add Note</h3>
            <p className="text-xs text-muted-foreground">For {contactName}</p>
          </div>
          <button onClick={onClose} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-muted">
            <X size={20} />
          </button>
        </div>

        {/* Form */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {/* Voice Recording Section */}
          <div className="bg-muted/50 rounded-xl p-4">
            <p className="text-sm font-medium mb-3">Voice Note</p>
            
            {isRecording ? (
              <div className="flex items-center justify-center gap-4">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-red-500 animate-pulse" />
                  <span className="text-lg font-mono">{formatTime(recordingTime)}</span>
                </div>
                <button
                  onClick={stopRecording}
                  className="w-12 h-12 rounded-full bg-red-500 text-white flex items-center justify-center"
                >
                  <Square size={20} fill="white" />
                </button>
                <button
                  onClick={cancelRecording}
                  className="text-sm text-muted-foreground"
                >
                  Cancel
                </button>
              </div>
            ) : hasVoiceNote ? (
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <Mic size={18} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Voice recorded</p>
                    <p className="text-xs text-muted-foreground">{formatTime(recordingTime)}</p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    setHasVoiceNote(false);
                    setRecordingTime(0);
                    setContent('');
                  }}
                  className="text-sm text-red-500"
                >
                  Remove
                </button>
              </div>
            ) : (
              <button
                onClick={startRecording}
                className="w-full flex items-center justify-center gap-2 py-3 border-2 border-dashed border-border rounded-xl text-muted-foreground hover:border-primary hover:text-primary transition-colors"
              >
                <Mic size={20} />
                <span>Tap to record</span>
              </button>
            )}
            
            <p className="text-xs text-muted-foreground text-center mt-2">
              Voice notes will be transcribed automatically
            </p>
          </div>

          {/* Text Note */}
          <div>
            <label className="text-sm font-medium mb-1.5 block">Or type a note</label>
            <textarea
              value={content}
              onChange={(e) => {
                setContent(e.target.value);
                if (e.target.value && hasVoiceNote) {
                  setHasVoiceNote(false);
                  setRecordingTime(0);
                }
              }}
              placeholder="Write your note here..."
              rows={4}
              className="w-full px-4 py-3 rounded-xl bg-muted border-0 focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
              disabled={isRecording}
            />
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-border flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 py-3 bg-muted text-foreground rounded-xl font-semibold"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={!content.trim() && !hasVoiceNote}
            className="flex-1 py-3 bg-primary text-primary-foreground rounded-xl font-semibold disabled:opacity-50"
          >
            Save Note
          </button>
        </div>
      </div>
    </>
  );
}

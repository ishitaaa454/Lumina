'use client';

import { useState } from 'react';
import { X } from 'lucide-react';
import { savePoem } from '@/lib/poem-storage';
import { Poem } from '@/types/poem';

interface PoemFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (poem: Poem) => void;
}

export default function PoemForm({ isOpen, onClose, onSave }: PoemFormProps) {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !body.trim()) return;

    const poem = savePoem({ title: title.trim(), body: body.trim() });
    onSave(poem);
    setTitle('');
    setBody('');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in">
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-md"
        onClick={onClose}
      />
      <div className="relative w-full max-w-2xl rounded-2xl bg-[var(--bg-secondary)] border border-[var(--accent)]/20 shadow-2xl p-8 md:p-10 animate-slide-in max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-[var(--accent)]/10">
          <div>
            <h2 className="text-3xl font-bold text-[var(--text-primary)] mb-1">Write a Poem</h2>
            <p className="text-sm text-[var(--text-secondary)]">Express your thoughts and emotions</p>
          </div>
          <button
            onClick={onClose}
            className="p-2.5 rounded-xl hover:bg-[var(--accent)]/20 text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-all hover:scale-110 active:scale-95"
            aria-label="Close"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label
              htmlFor="title"
              className="block text-sm font-semibold text-[var(--text-secondary)] mb-3 uppercase tracking-wide"
            >
              Title
            </label>
            <input
              id="title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter poem title..."
              className="w-full px-5 py-3.5 rounded-xl bg-[var(--bg-primary)] border border-[var(--accent)]/20 text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/50 focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/30 focus:border-[var(--accent)]/40 transition-all text-lg"
              autoFocus
            />
          </div>

          <div>
            <label
              htmlFor="body"
              className="block text-sm font-semibold text-[var(--text-secondary)] mb-3 uppercase tracking-wide"
            >
              Poem
            </label>
            <textarea
              id="body"
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Write your poem here...&#10;&#10;Line breaks will be preserved,&#10;allowing you to format your poetry&#10;exactly as you envision it."
              rows={14}
              className="w-full px-5 py-4 rounded-xl bg-[var(--bg-primary)] border border-[var(--accent)]/20 text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/50 focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/30 focus:border-[var(--accent)]/40 transition-all resize-none font-serif text-lg leading-relaxed scrollbar-thin"
            />
          </div>

          <div className="flex gap-3 justify-end pt-4 border-t border-[var(--accent)]/10">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3 rounded-xl bg-[var(--bg-primary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-[var(--accent)]/20 hover:border-[var(--accent)]/40 transition-all font-medium hover:scale-105 active:scale-95"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!title.trim() || !body.trim()}
              className="px-8 py-3 rounded-xl bg-[var(--accent)] text-white hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-all font-semibold shadow-lg shadow-[var(--accent)]/20 hover:shadow-[var(--accent)]/30 hover:scale-105 active:scale-95 disabled:hover:scale-100"
            >
              Save Poem
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

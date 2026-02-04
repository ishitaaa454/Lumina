'use client';

import { Trash2 } from 'lucide-react';
import { Poem } from '@/types/poem';

interface PoemCardProps {
  poem: Poem;
  onDelete: (id: string) => void;
}

export default function PoemCard({ poem, onDelete }: PoemCardProps) {
  const handleDelete = () => {
    if (confirm('Are you sure you want to delete this poem?')) {
      onDelete(poem.id);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <article className="relative group bg-[var(--bg-secondary)] border border-[var(--accent)]/20 rounded-2xl p-8 md:p-10 hover:border-[var(--accent)]/40 transition-all shadow-lg hover:shadow-xl hover:shadow-[var(--accent)]/5 animate-fade-in">
      <button
        onClick={handleDelete}
        className="absolute top-5 right-5 p-2.5 rounded-xl text-[var(--text-secondary)] hover:text-red-400 hover:bg-red-500/10 opacity-0 group-hover:opacity-100 transition-all hover:scale-110 active:scale-95"
        aria-label="Delete poem"
      >
        <Trash2 size={18} />
      </button>

      <header className="mb-6 pb-5 border-b border-[var(--accent)]/10">
        <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-primary)] mb-3 leading-tight tracking-tight">
          {poem.title}
        </h2>
        <time className="text-sm text-[var(--text-secondary)] font-medium flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] animate-pulse"></span>
          {formatDate(poem.createdAt)}
        </time>
      </header>

      <div className="prose prose-lg max-w-none">
        <div className="font-serif text-lg md:text-xl leading-[1.8] text-[var(--text-primary)] whitespace-pre-line break-words">
          {poem.body}
        </div>
      </div>
    </article>
  );
}

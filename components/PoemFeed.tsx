'use client';

import { useEffect, useState } from 'react';
import { Poem } from '@/types/poem';
import { getPoems, deletePoem } from '@/lib/poem-storage';
import PoemCard from './PoemCard';

export default function PoemFeed() {
  const [poems, setPoems] = useState<Poem[]>([]);

  useEffect(() => {
    setPoems(getPoems());
  }, []);

  const handleDelete = (id: string) => {
    deletePoem(id);
    setPoems(getPoems());
  };

  if (poems.length === 0) {
    return (
      <div className="text-center py-24 px-4 animate-fade-in">
        <div className="max-w-md mx-auto">
          <div className="mb-6 inline-flex items-center justify-center w-20 h-20 rounded-full bg-[var(--bg-secondary)] border border-[var(--accent)]/20">
            <svg className="w-10 h-10 text-[var(--accent)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </div>
          <h3 className="text-2xl md:text-3xl font-bold text-[var(--text-primary)] mb-3">Your poetry journal awaits</h3>
          <p className="text-lg text-[var(--text-secondary)] mb-1">
            No poems yet
          </p>
          <p className="text-sm text-[var(--text-secondary)]/70">
            Start writing your first poem to see it here
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-10 md:space-y-12">
      {poems.map((poem, index) => (
        <div key={poem.id} className="animate-fade-in" style={{ animationDelay: `${index * 100}ms` }}>
          <PoemCard poem={poem} onDelete={handleDelete} />
        </div>
      ))}
    </div>
  );
}

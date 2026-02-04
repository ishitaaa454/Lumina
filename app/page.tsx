'use client';

import { useState } from 'react';
import { PenTool } from 'lucide-react';
import ThemeSwitcher from '@/components/ThemeSwitcher';
import PoemForm from '@/components/PoemForm';
import PoemFeed from '@/components/PoemFeed';
import { Poem } from '@/types/poem';

export default function Home() {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  const handlePoemSaved = (poem: Poem) => {
    setRefreshKey((prev) => prev + 1);
  };

  return (
    <main className="min-h-screen">
      <header className="sticky top-0 z-40 bg-[var(--bg-primary)]/90 backdrop-blur-xl border-b border-[var(--accent)]/20 shadow-sm">
        <div className="max-w-4xl mx-auto px-4 md:px-6 py-5">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl md:text-4xl font-bold text-[var(--text-primary)] tracking-tight bg-gradient-to-r from-[var(--text-primary)] to-[var(--text-secondary)] bg-clip-text">
              Lumina
            </h1>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsFormOpen(true)}
                className="group flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--accent)] text-white hover:opacity-90 hover:scale-105 active:scale-95 transition-all shadow-lg shadow-[var(--accent)]/20 hover:shadow-[var(--accent)]/30 font-medium"
              >
                <PenTool size={18} className="group-hover:rotate-12 transition-transform" />
                <span className="hidden sm:inline">Write</span>
              </button>
              <ThemeSwitcher />
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 md:px-6 py-10 md:py-16">
        <PoemFeed key={refreshKey} />
      </div>

      <PoemForm
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onSave={handlePoemSaved}
      />
    </main>
  );
}

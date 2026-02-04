'use client';

import { useState } from 'react';
import { useTheme } from '@/contexts/ThemeContext';
import { Palette } from 'lucide-react';

const themes = [
  { id: 'midnight' as const, name: 'Midnight', description: 'Dark mode, deep blue/black', color: '#0a0e27' },
  { id: 'paper' as const, name: 'Paper', description: 'Light mode, warm beige/cream', color: '#f5f1e8' },
  { id: 'minimalist' as const, name: 'Minimalist', description: 'Pure white, stark black', color: '#ffffff' },
  { id: 'dream' as const, name: 'Dream', description: 'Pastel gradients, soft colors', color: '#fce7f3' },
  { id: 'forest' as const, name: 'Forest', description: 'Dark green, nature tones', color: '#0f2027' },
  { id: 'sunset' as const, name: 'Sunset', description: 'Warm orange and red hues', color: '#2d1b1b' },
  { id: 'ocean' as const, name: 'Ocean', description: 'Deep blue, teal waters', color: '#0a1929' },
  { id: 'lavender' as const, name: 'Lavender', description: 'Rich purple, elegant', color: '#2d1b3d' },
  { id: 'autumn' as const, name: 'Autumn', description: 'Warm brown, golden tones', color: '#2a1f1a' },
  { id: 'rose' as const, name: 'Rose', description: 'Soft pink, romantic', color: '#2d1b1f' },
  { id: 'twilight' as const, name: 'Twilight', description: 'Purple-blue gradient', color: '#1a1a2e' },
  { id: 'sage' as const, name: 'Sage', description: 'Soft green, serene', color: '#f5f1e8' },
];

export default function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="group flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--bg-secondary)] text-[var(--text-primary)] border border-[var(--accent)]/20 hover:border-[var(--accent)]/40 transition-all hover:scale-105 active:scale-95 shadow-sm hover:shadow-md"
        aria-label="Change theme"
      >
        <Palette size={18} className="group-hover:rotate-12 transition-transform" />
        <span className="hidden sm:inline font-medium">{themes.find(t => t.id === theme)?.name}</span>
      </button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-10"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute right-0 mt-3 w-72 max-h-[80vh] overflow-y-auto rounded-2xl bg-[var(--bg-secondary)] border border-[var(--accent)]/20 shadow-2xl z-20 p-2 animate-slide-in backdrop-blur-xl">
            {themes.map((t, index) => (
              <button
                key={t.id}
                onClick={() => {
                  setTheme(t.id);
                  setIsOpen(false);
                }}
                className={`w-full text-left px-5 py-3.5 rounded-xl transition-all mb-1 last:mb-0 flex items-center gap-3 ${
                  theme === t.id
                    ? 'bg-[var(--accent)]/20 text-[var(--text-primary)] shadow-md'
                    : 'text-[var(--text-secondary)] hover:bg-[var(--accent)]/10 hover:text-[var(--text-primary)]'
                } hover:scale-[1.02] active:scale-100`}
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div 
                  className="w-4 h-4 rounded-full border-2 border-[var(--accent)]/30 flex-shrink-0"
                  style={{ backgroundColor: t.color }}
                />
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-base mb-1">{t.name}</div>
                  <div className="text-xs opacity-75">{t.description}</div>
                </div>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

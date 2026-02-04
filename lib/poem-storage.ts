import { Poem } from '@/types/poem';

const STORAGE_KEY = 'lumina-poems';

export const getPoems = (): Poem[] => {
  if (typeof window === 'undefined') return [];
  
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Error reading poems from localStorage:', error);
    return [];
  }
};

export const savePoem = (poem: Omit<Poem, 'id' | 'createdAt'>): Poem => {
  const poems = getPoems();
  const newPoem: Poem = {
    ...poem,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
  };
  
  const updatedPoems = [newPoem, ...poems];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedPoems));
  return newPoem;
};

export const deletePoem = (id: string): void => {
  const poems = getPoems();
  const filtered = poems.filter((poem) => poem.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
};

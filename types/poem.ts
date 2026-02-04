export interface Poem {
  id: string;
  title: string;
  body: string;
  createdAt: string;
}

export type Theme = 
  | 'midnight' 
  | 'paper' 
  | 'minimalist' 
  | 'dream'
  | 'forest'
  | 'sunset'
  | 'ocean'
  | 'lavender'
  | 'autumn'
  | 'rose'
  | 'twilight'
  | 'sage';

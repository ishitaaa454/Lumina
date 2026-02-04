# Lumina - Poetry Journal

A beautiful digital poetry journal built with Next.js, Tailwind CSS, and Lucide React icons.

## Features

- 🎨 **Four Beautiful Themes**: Midnight, Paper, Minimalist, and Dream
- ✍️ **Write & Save Poems**: Simple interface to compose and save your poetry
- 📖 **Elegant Gallery**: View all your poems in a centered, readable layout
- 🗑️ **Manage Poems**: Delete poems you no longer want
- 💾 **Local Storage**: All poems persist in your browser
- 📱 **Responsive Design**: Works beautifully on all devices
- ✨ **Smooth Transitions**: Elegant theme switching animations

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Lucide React** (Icons)
- **LocalStorage** (Data persistence)

## Project Structure

```
├── app/
│   ├── layout.tsx      # Root layout with theme provider
│   ├── page.tsx        # Main page with feed and navigation
│   └── globals.css     # Global styles and theme variables
├── components/
│   ├── ThemeSwitcher.tsx  # Theme selection component
│   ├── PoemForm.tsx       # Write poem modal
│   ├── PoemCard.tsx       # Individual poem display
│   └── PoemFeed.tsx       # Main feed component
├── contexts/
│   └── ThemeContext.tsx   # Theme management context
├── lib/
│   └── poem-storage.ts    # LocalStorage utilities
└── types/
    └── poem.ts            # TypeScript types
```

## Themes

- **Midnight**: Dark mode with deep blue/black background and silver text
- **Paper**: Light mode with warm beige/cream background and dark charcoal text
- **Minimalist**: Pure white background with stark black text
- **Dream**: Pastel mode with soft gradients of pink/lilac and dark purple text

Enjoy writing! ✨

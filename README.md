# Mini Dev Toolkit

A lightweight collection of everyday developer tools built with Next.js 14 and Tailwind CSS.

## Features

- **JSON Formatter** - Paste raw JSON and instantly format it with syntax-friendly indentation. Validates input and reports parse errors with a single click.
- **Color Palette Generator** - Generates harmonious 5-color palettes using evenly-spaced hues on the color wheel. Click any swatch to copy its hex value to the clipboard.
- **Password Generator** - Creates cryptographically random passwords with configurable length (8–64 characters) and character sets (uppercase, lowercase, numbers, symbols). Displays a real-time strength indicator.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Tech Stack

- [Next.js 14](https://nextjs.org/) (App Router)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- React 18 (Server + Client Components)

## Directory Structure

```
src/
├── app/
│   ├── layout.tsx       # Root layout (metadata, fonts, dark background)
│   ├── page.tsx         # Main page with tab navigation
│   └── globals.css      # Global styles
└── components/
    ├── JsonFormatter.tsx
    ├── ColorPalette.tsx
    └── PasswordGenerator.tsx
```

# Vi The Ngo, portfolio

Personal portfolio in English and Danish, built with Next.js 14, TypeScript and Tailwind CSS.

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:3000. Use `npm run build` and `npm run start` for a production build.

## Update the content

- `lib/translations.ts`: all text, in English (`en`) and Danish (`da`)
- `lib/data/timeline.data.tsx`: jobs, education and projects, in order
- `lib/data/skills.data.ts`: skills by category
- `components/sections/contact-section.tsx`: contact links
- `tailwind.config.ts`: colors

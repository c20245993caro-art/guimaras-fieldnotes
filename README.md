# Guimaras Fieldnotes

A multi-page cultural heritage, local tourism, and festival guide to Guimaras Island in Western Visayas, Philippines. The visual direction borrows from printed field guides: warm paper, botanical green, mango-gold details, editorial serif type, island coordinates, and a small sun-stamp motif.

## Routes

- `/` — destination introduction and featured places and traditions
- `/landmarks` — six heritage, coastal, and natural highlights
- `/festivals` — four cultural calendar entries and visitor etiquette
- `/visit` — practical travel notes and a visitor inquiry form

## Run locally

Requires Node.js 22.23.4 or newer.

```sh
npm install
npm run dev
```

Create and test a production build:

```sh
npm run build
npm run preview
```

## Implementation

- Astro file-based routing and reusable layouts/components under `src/layouts/` and `src/components/`
- Structured landmark and festival content under `src/data/`
- Tailwind CSS v4 is loaded through the Vite plugin; the visual system and responsive page styling live in `src/styles/global.css`
- GSAP and ScrollTrigger provide the home intro, inner-page reveals, scroll reveals, and reading progress indicator
- The theme toggle saves the preference in `localStorage`; animations are disabled when reduced motion is requested
- The visitor form validates required fields in the browser and prepares an email draft. It does not transmit messages; add the tourism office recipient in the email app before sending.

## Deployment

The site builds as static output and can be deployed to Vercel by importing the Git repository. The default Astro build command is `npm run build`; the output directory is `dist`.

## Editorial notes

Travel details and festival dates can change. Verify boat services, access, fees, weather, event dates, and tourism office hours with local authorities before traveling. The current Unsplash imagery is illustrative rather than documentary photography of the listed sites.

# Votre Offre Services - Tanger Med Logistics Platform

![App Preview](https://imgix.cosmicjs.com/1e6cd890-51e0-11f1-8305-f921d082af6c-autopilot-photo-1521791136064-7986c2920216-1779015844961.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A modern Next.js application showcasing integrated logistics services from Tanger Med port, targeting Belgian logistics groups. Built with Cosmic CMS for content management.

## Features

- 🏢 **Prospects Directory** - Browse Belgian logistics companies with filtering
- 🎯 **Service Offerings** - Showcase integrated logistics services
- 📝 **Strategic Notes** - Categorized strategic insights and analysis
- 🔗 **Connected Content** - Notes linked to related prospects
- 🎨 **Modern Design** - Professional, responsive interface
- ⚡ **Server-Side Rendering** - Fast page loads with Next.js 16

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6a09a00fa6022ba88890727a&clone_repository=6a09a194a6022ba8889072cd)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for: Votre offre de services intégrée au départ de **Tanger Med** (et bientôt **Nador West Med**) coche exactement toutes les cases des besoins opérationnels des grands groupes logistiques belges. En tant que commissionnaire et facilitateur de transport, plusieurs profils d'entreprises belges clés de votre dossier ont un intérêt stratégique direct à collaborer avec vous : ### 1. Les spécialistes du groupage et des flux routiers Europe-Maroc * **Transuniverse Forwarding** : C'est l'un des acteurs les plus directement ciblés. Disposant déjà d'une filiale marocaine (*Transuniverse Forwarding Maroc*), ce groupe est un pur spécialiste du **groupage international** et du fret routier. Ils gèrent d'importants volumes de remorques transitant par Tanger Med. * **Ziegler Group** : Disposant de *Ziegler Maroc*, ce géant de la logistique gère de volumineux flux de transports multimodaux. ### 2. Les logisticiens industriels et de niche (Chimie, Pharma, Agroalimentaire) * **H.Essers** : leaders européens de la logistique à haute valeur ajoutée. * **Katoen Natie** : opérateur mondial d'infrastructures et de terminaux. ### 3. Les acteurs de la logistique portuaire d'Anvers-Bruges * **Van Moer Logistics** et **Zuidnatie**. notes"

### Code Generation Prompt

> Build a Next.js application for a website called "Votre offre services". The content is managed in Cosmic CMS with the following object types: prospects, service-offerings, strategic-notes. Create a beautiful, modern, responsive design with a homepage and pages for each content type.

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used

- **Next.js 16** - React framework with App Router
- **React 19** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Cosmic CMS** - Content management
- **Cosmic SDK** - Data fetching

## Getting Started

### Prerequisites

- Node.js 18+ or Bun
- A Cosmic account with the required content types

### Installation

1. Clone the repository
2. Install dependencies:
```bash
bun install
```

3. Set up environment variables in `.env.local`:
```
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

4. Run the development server:
```bash
bun run dev
```

## Cosmic SDK Examples

```typescript
// Fetch all prospects with depth
const response = await cosmic.objects
  .find({ type: 'prospects' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)

// Fetch a single strategic note with related prospects
const response = await cosmic.objects
  .findOne({ type: 'strategic-notes', slug })
  .depth(1)
```

## Cosmic CMS Integration

This application uses three content types:
- **Prospects** - Belgian logistics companies
- **Service Offerings** - Logistics services
- **Strategic Notes** - Strategic insights with linked prospects

## Deployment Options

Deploy easily on Vercel or Netlify. Make sure to set the environment variables in your hosting platform's dashboard.

<!-- README_END -->
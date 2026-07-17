# UP66 Cafe

A premium, modern, responsive website for **UP66 Cafe** — a popular cafe and
restaurant in Gyanpur, Bhadohi, Uttar Pradesh.

## Tech stack

- [Next.js 14](https://nextjs.org/) (App Router) + TypeScript
- [Tailwind CSS](https://tailwindcss.com/) for styling and design tokens
- [Framer Motion](https://www.framer.com/motion/) for animation
- [Lucide Icons](https://lucide.dev/) for iconography

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Project structure

```
app/
  layout.tsx        Root layout, fonts, metadata, LocalBusiness schema
  page.tsx           Assembles all sections
  sitemap.ts         Dynamic sitemap
  globals.css        Design tokens, glassmorphism, grain texture, theming
components/
  Navbar.tsx         Sticky glass navigation + mobile menu
  Hero.tsx           Full-screen hero with CTAs
  About.tsx          About Us section
  WhyChooseUs.tsx     Animated feature cards
  FeaturedMenu.tsx    Menu item cards (image, description, price)
  Gallery.tsx         Pinterest-style masonry gallery
  Reviews.tsx         Google rating + testimonial cards
  Stats.tsx           Animated counters
  VisitUs.tsx         Address, hours, phone, Google Maps embed
  ContactForm.tsx     Name / phone / message form
  Footer.tsx          Quick links, hours, socials
  ScrollProgress.tsx  Top scroll progress bar
  ThemeToggle.tsx     Dark / light theme switch
  FloatingWhatsApp.tsx Floating WhatsApp CTA
  ui/
    Button.tsx        Shared button (link or button, 3 variants)
    Card.tsx           Shared glassmorphic card
    Counter.tsx        Animated number counter
lib/
  data.ts             All site content (menu, gallery, reviews, config)
  utils.ts            Small class-name helper
```

## Customizing content

Almost all copy, menu items, prices, gallery images, and testimonials live in
`lib/data.ts` — edit that file to update the site without touching any
component markup.

## Notes

- Menu, gallery, and hero imagery use royalty-free Unsplash placeholder URLs.
  Swap in real photography via `lib/data.ts` and the relevant components
  before launch.
- The Google Maps embed and "Get Directions" link use the address in
  `siteConfig`. Replace with the exact Google Maps place link for the most
  accurate pin.
- The contact form currently simulates a submission on the client. Wire
  `ContactForm.tsx`'s `handleSubmit` up to an API route, email service, or
  CRM to actually receive messages.
- Theme preference is persisted to `localStorage` under the `up66-theme` key.

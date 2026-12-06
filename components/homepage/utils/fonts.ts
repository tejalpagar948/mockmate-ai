import { IBM_Plex_Mono, Plus_Jakarta_Sans, Space_Grotesk } from 'next/font/google';

// Studio design fonts, exposed as CSS
// variables (consumed by the font-display / font-jakarta / font-plex
// utilities in globals.css) and applied app-wide in app/layout.tsx.
const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-space-grotesk',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-plus-jakarta',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['500', '600'],
  variable: '--font-ibm-plex-mono',
});

export const studioFontVariables = `${spaceGrotesk.variable} ${plusJakarta.variable} ${ibmPlexMono.variable}`;

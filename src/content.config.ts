/**
 * Vaste velden voor inhoud die zich herhaalt (vergelijkbaar met ACF-veldgroepen).
 * Falcon Race: enkel de tijdlijn "Falcon Race door de jaren heen", tweetalig (NL + EN).
 * Elk item staat in src/content/tijdlijn.yaml; de volgorde op de site volgt het nummer vooraan de id.
 */
import { defineCollection } from 'astro:content';
import { file } from 'astro/loaders';
import { z } from 'astro/zod';

const tekst = z.object({ nl: z.string(), en: z.string() });

const tijdlijn = defineCollection({
  loader: file('./src/content/tijdlijn.yaml'),
  schema: ({ image }) =>
    z.object({
      /** Datum zoals getoond, bv. "Augustus 2024" / "August 2024" */
      datum: tekst,
      titel: tekst,
      /** Alinea's gescheiden door een lege regel */
      tekst: tekst,
      foto: image(),
      alt: tekst,
      /** Optioneel: link naar een filmpje (YouTube) */
      video: z.url().optional(),
      /** Foto is een logo (niet bijsnijden) */
      logo: z.boolean().default(false),
    }),
});

export const collections = { tijdlijn };

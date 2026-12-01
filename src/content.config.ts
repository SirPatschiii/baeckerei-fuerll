import { defineCollection, reference } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { dayKeys } from './lib/days';
import { productCategories, productTags } from './lib/products';

// Wochentage, an denen die Bäckerei backt (sonntags geschlossen).
const dayKey = z.enum(dayKeys);

// Uhrzeit im Format HH:MM (24 Stunden).
const time = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, 'Uhrzeit im Format HH:MM angeben');

// Ein Backtag: entweder nur der Wochentag oder zusätzlich die Einschränkung
// auf gerade bzw. ungerade Kalenderwochen.
const daySpec = z.union([
  dayKey,
  z.object({
    day: dayKey,
    weeks: z.enum(['even', 'odd']),
  }),
]);

// Filialen mit Adresse, Telefon, Öffnungszeiten und Rabattzeiten.
const shops = defineCollection({
  loader: file('src/content/shops.yaml'),
  schema: z.object({
    name: z.string(),
    kind: z.enum(['main', 'branch']),
    street: z.string(),
    postcode: z.string().regex(/^\d{5}$/),
    town: z.string(),
    phone: z.string(),
    openingHours: z
      .array(
        z.object({
          days: z.array(dayKey).min(1),
          opens: time,
          closes: time,
        }),
      )
      .min(1),
    discountFrom: z.array(
      z.object({
        days: z.array(dayKey).min(1),
        from: time,
      }),
    ),
  }),
});

// Brot- und Brötchenkalender: welche Backware gibt es an welchem Tag.
const breadCalendar = defineCollection({
  loader: file('src/content/bread-calendar.yaml'),
  schema: z.object({
    name: z.string(),
    category: z.enum(['bread', 'roll']),
    days: z.union([z.literal('daily'), z.array(daySpec).min(1)]),
    except: z.array(dayKey).optional(),
    variants: z.string().optional(),
    note: z.string().optional(),
  }),
});

// Neuigkeiten als Markdown-Dateien, eine Datei pro Meldung.
const news = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    summary: z.string(),
    pinned: z.boolean().default(false),
  }),
});

// Sortiment: ausgewählte Backwaren mit Beschreibung, eine Markdown-Datei pro Produkt.
// Backtage kommen aus dem Brotkalender (calendar), damit sie nur an einer Stelle gepflegt werden.
const products = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/products' }),
  schema: z
    .object({
      name: z.string(),
      category: z.enum(productCategories),
      summary: z.string(),
      tags: z.array(z.enum(productTags)).default([]),
      calendar: z.array(reference('breadCalendar')).default([]),
      availability: z.string().optional(),
      isNew: z.boolean().default(false),
    })
    .refine((product) => product.calendar.length > 0 || product.availability, {
      message: 'Entweder "calendar" (Backtage) oder "availability" (z. B. "nur auf Bestellung") angeben',
    }),
});

export const collections = { shops, breadCalendar, news, products };

// Gallery photos come from images-src/gallery (see scripts/optimize-images.mjs).
// To caption / categorise a photo, add its original file name below.
// New photos that are not listed here still appear, under "All".

import manifest from './gallery-manifest.json';

export const categories = ['Interiors', 'Exteriors & Painting', 'Civil & Repairs', 'Plumbing & Bathrooms'];

const details = {
  'WhatsApp Image 2026-12-07 at 1.03.42 PM.jpeg': ['Interiors', 'False ceiling with cove lighting'],
  'WhatsApp Image 2026-12-07 at 1.06.58 PM.jpeg': ['Exteriors & Painting', 'Facade with new service pipelines'],
  'WhatsApp Image 2026-12-07 at 1.07.27 PM.jpeg': ['Exteriors & Painting', 'Balcony facade restoration'],
  'WhatsApp Image 2026-12-07 at 12.24.46 PM (1).jpeg': ['Civil & Repairs', 'Scaffolding for exterior repairs'],
  'WhatsApp Image 2026-12-07 at 12.24.46 PM.jpeg': ['Civil & Repairs', 'Exterior wall work in progress'],
  'WhatsApp Image 2026-12-07 at 12.25.17 PM.jpeg': ['Civil & Repairs', 'Building scaffolding & safety sheathing'],
  'WhatsApp Image 2026-12-07 at 12.28.53 PM (1).jpeg': ['Interiors', 'Wall panelling in progress'],
  'WhatsApp Image 2026-12-07 at 12.28.53 PM.jpeg': ['Interiors', 'Wall panelling detail'],
  'WhatsApp Image 2026-12-07 at 12.30.30 PM (1).jpeg': ['Interiors', 'Bedroom renovation'],
  'WhatsApp Image 2026-12-07 at 12.30.30 PM.jpeg': ['Plumbing & Bathrooms', 'Bathroom fittings & tiling'],
  'WhatsApp Image 2026-12-07 at 12.30.31 PM (1).jpeg': ['Interiors', 'Living room renovation'],
  'WhatsApp Image 2026-12-07 at 12.30.31 PM (2).jpeg': ['Interiors', 'Marble feature wall'],
  'WhatsApp Image 2026-12-07 at 12.30.31 PM.jpeg': ['Interiors', 'Living & dining interiors'],
  'WhatsApp Image 2026-12-07 at 12.30.32 PM.jpeg': ['Plumbing & Bathrooms', 'Vessel sink & vanity installation'],
  'WhatsApp Image 2026-12-07 at 12.38.05 PM (1).jpeg': ['Civil & Repairs', 'Structural wall repairs'],
  'WhatsApp Image 2026-12-07 at 12.38.05 PM.jpeg': ['Civil & Repairs', 'Scaffolding for wall repairs'],
  'WhatsApp Image 2026-12-07 at 12.38.46 PM.jpeg': ['Exteriors & Painting', 'Textured exterior finish'],
  'WhatsApp Image 2026-12-07 at 12.43.07 PM.jpeg': ['Exteriors & Painting', 'Housing society building'],
  'WhatsApp Image 2026-12-07 at 12.44.25 PM.jpeg': ['Exteriors & Painting', 'Exterior painting in progress'],
  'WhatsApp Image 2026-12-07 at 12.45.26 PM.jpeg': ['Exteriors & Painting', 'Repainted residential building'],
  'WhatsApp Image 2026-12-07 at 12.50.37 PM (1).jpeg': ['Plumbing & Bathrooms', 'Drainage pipeline installation'],
  'WhatsApp Image 2026-12-07 at 12.50.37 PM.jpeg': ['Plumbing & Bathrooms', 'Drainage trench & chamber'],
  'WhatsApp Image 2026-12-07 at 12.58.25 PM.jpeg': ['Civil & Repairs', 'Renovation crew on site'],
};

export const galleryPhotos = manifest.map((photo) => {
  const [category, title] = details[photo.file] || [null, 'Project photo'];
  return { ...photo, category, title };
});

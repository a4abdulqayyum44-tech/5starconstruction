import { useEffect, useMemo, useState } from 'react';
import PageHero from '../components/PageHero.jsx';
import Lightbox from '../components/Lightbox.jsx';
import QuoteCta from '../components/QuoteCta.jsx';
import useReveal from '../hooks/useReveal.js';
import { categories, galleryPhotos } from '../data/gallery.js';
import { grayscalePhotos } from '../data/content.js';

const ALL = 'All';

export default function Gallery() {
  const [filter, setFilter] = useState(ALL);
  const [openIndex, setOpenIndex] = useState(null);

  useReveal();

  useEffect(() => {
    document.title = 'Gallery | 5 Star Constructions';
  }, []);

  // Only show filter buttons for categories that actually have photos.
  const filters = useMemo(() => {
    const counts = categories
      .map((c) => ({ name: c, count: galleryPhotos.filter((p) => p.category === c).length }))
      .filter((c) => c.count > 0);
    return [{ name: ALL, count: galleryPhotos.length }, ...counts];
  }, []);

  const visible = useMemo(
    () => (filter === ALL ? galleryPhotos : galleryPhotos.filter((p) => p.category === filter)),
    [filter]
  );

  return (
    <main>
      <PageHero
        crumb="Gallery"
        eyebrow="Our Gallery"
        title={
          <>
            Our Work, <span className="text-brand">On Site.</span>
          </>
        }
        intro="A look at recent plumbing, civil, painting, waterproofing and interior projects completed by the 5 Star Constructions team — from housing societies to individual homes."
        stats={[
          { value: galleryPhotos.length, label: 'Project photos' },
          { value: filters.length - 1, label: 'Categories' },
          { value: '23+', label: 'Years of experience', accent: true },
        ]}
      />

      <section className="section gallery-section">
        <div className="site-container">
          <div className="gallery-filters" role="toolbar" aria-label="Filter photos by category">
            {filters.map((f) => (
              <button
                key={f.name}
                type="button"
                className={`gallery-filter ${filter === f.name ? 'is-active' : ''}`}
                aria-pressed={filter === f.name}
                onClick={() => setFilter(f.name)}
              >
                {f.name} <span className="gallery-filter-count">{f.count}</span>
              </button>
            ))}
          </div>

          {visible.length === 0 ? (
            <p className="text-soft py-5 text-center">No photos in this category yet.</p>
          ) : (
            <div className="gallery-grid" key={filter}>
              {visible.map((photo, i) => (
                <button
                  type="button"
                  key={photo.src}
                  className="gallery-item"
                  style={{ animationDelay: `${Math.min(i, 12) * 40}ms` }}
                  onClick={() => setOpenIndex(i)}
                  aria-label={`Open photo: ${photo.title}`}
                >
                  <img
                    src={photo.thumb}
                    alt={photo.title}
                    width={photo.width}
                    height={photo.height}
                    loading={i < 6 ? 'eager' : 'lazy'}
                    decoding="async"
                    className={grayscalePhotos ? 'grayscale' : ''}
                  />
                  <span className="gallery-item-caption">
                    {photo.category && <span className="small-caps">{photo.category}</span>}
                    <span className="gallery-item-title">{photo.title}</span>
                  </span>
                  <span className="gallery-item-zoom" aria-hidden="true">+</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      <QuoteCta />

      {openIndex !== null && (
        <Lightbox photos={visible} index={openIndex} onClose={() => setOpenIndex(null)} onChange={setOpenIndex} />
      )}
    </main>
  );
}

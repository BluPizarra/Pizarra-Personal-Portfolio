import { useMemo, useState } from 'react';
import { GALLERY_ITEMS } from '../data/gallery';
import { Badge } from './ui/Badge';
import Button from './ui/Button';
import { buttonVariants } from './ui/buttonVariants';
import { Dialog } from './ui/Dialog';

const GALLERY_FILTERS = ['All', 'Island Escapes', 'Nightlife Hotspots'];

const CloseXIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.4"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M18 6 6 18" />
    <path d="M6 6l12 12" />
  </svg>
);

const PictureGallery = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [blogItem, setBlogItem] = useState(null);

  const visibleItems = useMemo(() => {
    if (activeCategory === 'All') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const activePhoto =
    selectedIndex !== null && visibleItems[selectedIndex]
      ? visibleItems[selectedIndex]
      : null;

  const handleStep = (delta) => {
    if (selectedIndex === null || visibleItems.length === 0) return;
    setSelectedIndex(
      (selectedIndex + delta + visibleItems.length) % visibleItems.length
    );
  };

  return (
    <section aria-labelledby="gallery-heading" className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border)] pb-4">
        <div>
          <h1 id="gallery-heading" className="fluid-h1 font-extrabold text-[var(--heading)]">
            Visual Gallery
          </h1>
          <p className="mt-1 max-w-[64ch] text-sm text-[var(--text-muted)] sm:text-base">
            All 10 destination photographs and stories from the Blu Travel &amp; Nightlife Journal.
          </p>
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter gallery items">
          {GALLERY_FILTERS.map((cat) => {
            const active = activeCategory === cat;
            return (
              <Button
                key={cat}
                variant={active ? 'primary' : 'outline'}
                size="sm"
                aria-pressed={active}
                onClick={() => {
                  setActiveCategory(cat);
                  setSelectedIndex(null);
                }}
              >
                {cat}
              </Button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visibleItems.map((item, idx) => (
          <figure
            key={item.id}
            className="flex flex-col justify-between overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface)]"
          >
            <div className="aspect-[5/4] w-full overflow-hidden border-b border-[var(--border)] bg-[#ffffff]">
              <img
                src={`${import.meta.env.BASE_URL}${item.image}`}
                alt={`${item.title} (${item.location}) photograph`}
                width={item.width}
                height={item.height}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>

            <figcaption className="flex flex-1 flex-col justify-between gap-4 p-4">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge variant="slate">{item.category}</Badge>
                  <span className="font-mono text-xs text-[var(--text-muted)]">
                    {item.location}
                  </span>
                </div>
                <h2 className="text-base font-bold text-[var(--heading)]">
                  {item.title}
                </h2>
                <p className="text-xs leading-relaxed text-[var(--text-muted)]">
                  {item.caption}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => setSelectedIndex(idx)}
                >
                  Open Full View
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setBlogItem(item)}
                >
                  Read Blog
                </Button>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Full View Photo Lightbox Modal */}
      <Dialog
        isOpen={Boolean(activePhoto)}
        onClose={() => setSelectedIndex(null)}
        labelledBy="gallery-modal-title"
        maxWidth="max-w-3xl"
      >
        {activePhoto && (
          <>
            <div className="flex items-center justify-between gap-4 border-b border-[var(--border)] bg-[var(--rail-bg)] px-5 py-3.5 text-[var(--rail-text)]">
              <div className="min-w-0">
                <p className="font-mono text-xs text-[var(--rail-muted)]">
                  {activePhoto.category} · {selectedIndex + 1} of {visibleItems.length}
                </p>
                <h3 id="gallery-modal-title" className="truncate text-base font-bold">
                  {activePhoto.title}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close picture preview"
                onClick={() => setSelectedIndex(null)}
                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md border border-[var(--control-border)] bg-[var(--surface)] text-[var(--text)] hover:bg-[var(--surface-alt)]"
              >
                <CloseXIcon />
              </button>
            </div>

            <div className="space-y-4 p-5">
              <div className="overflow-hidden rounded-md border border-[var(--border)] bg-[#ffffff]">
                <img
                  src={`${import.meta.env.BASE_URL}${activePhoto.image}`}
                  alt={`${activePhoto.title} (${activePhoto.location}) full resolution photograph`}
                  width={activePhoto.width}
                  height={activePhoto.height}
                  className="mx-auto max-h-[60dvh] w-auto object-contain"
                />
              </div>

              <p className="text-sm text-[var(--text)]">{activePhoto.caption}</p>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-3">
                <Button variant="outline" size="sm" onClick={() => handleStep(-1)}>
                  Previous Image
                </Button>
                <div className="flex flex-wrap gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setBlogItem(activePhoto);
                      setSelectedIndex(null);
                    }}
                  >
                    Read Blog
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => handleStep(1)}>
                    Next Image
                  </Button>
                </div>
              </div>
            </div>
          </>
        )}
      </Dialog>

      {/* Read Blog Story Modal */}
      <Dialog
        isOpen={Boolean(blogItem)}
        onClose={() => setBlogItem(null)}
        labelledBy="gallery-blog-modal-title"
        maxWidth="max-w-2xl"
      >
        {blogItem && (
          <>
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border)] bg-[var(--rail-bg)] px-5 py-4 text-[var(--rail-text)]">
              <div className="min-w-0">
                <p className="font-mono text-xs text-[var(--rail-muted)]">
                  {blogItem.category} · {blogItem.location} · {blogItem.readTime}
                </p>
                <h3 id="gallery-blog-modal-title" className="text-lg font-bold">
                  {blogItem.title}
                </h3>
                <p className="mt-0.5 font-mono text-xs text-[var(--rail-muted)]">
                  {blogItem.tagline}
                </p>
              </div>
              <button
                type="button"
                aria-label="Close blog article"
                onClick={() => setBlogItem(null)}
                className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-md border border-[var(--control-border)] bg-[var(--surface)] text-[var(--text)] hover:bg-[var(--surface-alt)]"
              >
                <CloseXIcon />
              </button>
            </div>

            <div className="max-h-[70dvh] space-y-4 overflow-y-auto p-5 text-sm leading-relaxed text-[var(--text)]">
              {blogItem.blogParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-4">
                <a
                  href={blogItem.blogUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={buttonVariants({ variant: 'primary', size: 'sm' })}
                >
                  Open Live Journal Article
                </a>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    const idx = visibleItems.findIndex((x) => x.id === blogItem.id);
                    setBlogItem(null);
                    if (idx !== -1) setSelectedIndex(idx);
                  }}
                >
                  Open Full View
                </Button>
              </div>
            </div>
          </>
        )}
      </Dialog>
    </section>
  );
};

export default PictureGallery;

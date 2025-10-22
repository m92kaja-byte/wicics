import Image from 'next/image';
import { getActiveLocale, getDictionary } from '@/lib/i18n';

const galleryItems = [
  {
    id: 1,
    alt: 'Traditional dance performance',
    src: 'https://placehold.co/600x400?text=Taniec'
  },
  {
    id: 2,
    alt: 'Local crafts exhibition',
    src: 'https://placehold.co/600x400?text=Rękodzieło'
  },
  {
    id: 3,
    alt: 'Community festival',
    src: 'https://placehold.co/600x400?text=Festyn'
  }
];

export default async function GalleryPage() {
  const locale = getActiveLocale();
  const messages = await getDictionary(locale);

  return (
    <section className="space-y-6">
      <header>
        <h1 className="text-3xl font-semibold">{messages.nav.gallery}</h1>
        <p className="text-slate-600">
          Zobacz, jak wspólnie celebrujemy kulturę i tradycję.
        </p>
      </header>
      <div className="grid gap-6 sm:grid-cols-2">
        {galleryItems.map((item) => (
          <figure
            key={item.id}
            className="overflow-hidden rounded border border-slate-200 bg-white shadow-sm"
          >
            <Image
              alt={item.alt}
              className="h-48 w-full object-cover"
              height={400}
              src={item.src}
              width={600}
            />
            <figcaption className="p-4 text-sm text-slate-500">
              {item.alt}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

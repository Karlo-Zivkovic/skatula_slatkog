import { useTranslations, useLocale } from 'next-intl';
import { Link } from '@/i18n/navigation';
import Image from 'next/image';
import { gridCategories, seasonalCategories } from '@/lib/categories';
import { pastries } from '@/lib/pastries';
import { boxes } from '@/lib/boxes';

function getCount(slug: string): number {
  const box = boxes.find((b) => b.categorySlug === slug);
  if (box) return box.items.length;
  return pastries.filter((p) => p.category === slug).length;
}

export default function Gallery() {
  const t = useTranslations('gallery');
  const locale = useLocale();

  return (
    <section id="gallery" className="min-h-screen flex items-center px-4 md:px-6 bg-cream">
      <div className="max-w-6xl mx-auto w-full py-12 md:py-20">
        <div className="text-center mb-10 md:mb-16">
          <p className="text-gold text-sm uppercase tracking-[0.3em] mb-4">
            {t('subtitle')}
          </p>
          <h2 className="font-display text-4xl md:text-6xl text-brown leading-tight">
            {t('title')}
          </h2>
          <div className="w-12 h-0.5 bg-gold mx-auto mt-6" />
        </div>

        {/* Seasonal banner(s) */}
        {seasonalCategories.map((cat) => (
          <SeasonalBanner key={cat.slug} slug={cat.slug} coverImage={cat.coverImage} hr={locale === 'hr'} />
        ))}

        {/* Row 1: 2 large cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {gridCategories.slice(0, 2).map((cat) => (
            <CategoryCard
              key={cat.slug}
              cat={{
                slug: cat.slug,
                gradient: cat.gradient,
                coverImage: cat.coverImage,
                name: locale === 'hr' ? cat.nameHr : cat.nameEn,
                description: locale === 'hr' ? cat.descriptionHr : cat.descriptionEn,
                coverImagePosition: cat.coverImagePosition,
              }}
              count={cat.type === 'showcase' ? null : getCount(cat.slug)}
              t={t}
              height="h-64 md:h-80"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          ))}
        </div>

        {/* Row 2: 3 smaller cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {gridCategories.slice(2).map((cat) => (
            <CategoryCard
              key={cat.slug}
              cat={{
                slug: cat.slug,
                gradient: cat.gradient,
                coverImage: cat.coverImage,
                name: locale === 'hr' ? cat.nameHr : cat.nameEn,
                description: locale === 'hr' ? cat.descriptionHr : cat.descriptionEn,
                coverImagePosition: cat.coverImagePosition,
              }}
              count={cat.type === 'showcase' ? null : getCount(cat.slug)}
              t={t}
              height="h-56 md:h-64"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function CategoryCard({
  cat,
  count,
  t,
  height,
  sizes,
}: {
  cat: { slug: string; name: string; description: string; gradient: string; coverImage: string; coverImagePosition?: string };
  count: number | null;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  t: any;
  height: string;
  sizes: string;
}) {
  return (
    <Link
      href={`/galerija/${cat.slug}`}
      className={`group relative overflow-hidden rounded-2xl ${height} block`}
    >
      <Image
        src={cat.coverImage}
        alt={cat.name}
        fill
        sizes={sizes}
        className="object-cover transition-transform duration-500 group-hover:scale-105"
        style={{ objectPosition: cat.coverImagePosition ?? 'center' }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-brown/80 via-brown/20 to-brown/10" />

      {count !== null && (
        <div className="absolute top-4 right-4 bg-gold text-white text-xs uppercase tracking-widest px-3 py-1 rounded-full shadow-md">
          {count} {count === 1 ? t('item') : t('items')}
        </div>
      )}

      <div className="absolute top-4 left-4 text-white/0 group-hover:text-gold transition-all duration-300 group-hover:translate-x-1">
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H7M17 7v10" />
        </svg>
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-6">
        <h3 className="font-display text-3xl text-white drop-shadow mb-1">{cat.name}</h3>
        <p className="text-white/70 text-sm max-h-0 overflow-hidden group-hover:max-h-10 transition-all duration-300">
          {cat.description}
        </p>
      </div>
    </Link>
  );
}

function SeasonalBanner({ slug, coverImage, hr }: { slug: string; coverImage: string; hr: boolean }) {
  return (
    <Link
      href={`/galerija/${slug}`}
      className="group relative mb-6 flex flex-col md:flex-row overflow-hidden rounded-2xl shadow-lg"
      style={{ background: 'linear-gradient(135deg, #7A1F1F 0%, #3B0D0D 100%)' }}
    >
      <div className="relative z-10 flex flex-col justify-center p-7 md:p-10 md:w-1/2 text-white">
        <p className="text-gold-light text-xs uppercase tracking-[0.3em] mb-3">
          {hr ? 'Blagdanska ponuda' : 'Holiday offer'}
        </p>
        <h3 className="font-display text-4xl md:text-5xl leading-tight mb-3">
          {hr ? 'Božić stiže u Škatulu slatkog' : 'Christmas comes to Škatula slatkog'}
        </h3>
        <p className="text-white/80 text-sm md:text-base mb-6 max-w-md">
          {hr
            ? 'Božićna Škatula s 12 vrsta suhih slastica i karamelom kao posebnim dodatkom, uz našu božićnu kolekciju petit foursa.'
            : 'A Christmas Box of 12 kinds of biscuits and cookies with caramel as a special extra, plus our Christmas petit fours collection.'}
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <span className="bg-gold text-white px-5 py-2 rounded-full text-sm font-semibold shadow">
            1 kg · 45 €
          </span>
          <span className="text-gold-light text-sm uppercase tracking-widest group-hover:translate-x-1 transition-transform">
            {hr ? 'Pogledaj ponudu' : 'See the offer'} →
          </span>
        </div>
      </div>
      <div className="relative h-64 md:h-auto md:min-h-80 md:w-1/2 overflow-hidden">
        <Image
          src={coverImage}
          alt={hr ? 'Božićna Škatula' : 'Christmas Box'}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          style={{ objectPosition: 'center 60%' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b md:bg-gradient-to-r from-[#5a1616]/60 to-transparent" />
      </div>
    </Link>
  );
}

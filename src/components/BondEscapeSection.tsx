import { ESCAPE_STRIPS } from '../data/content';

interface BondEscapeSectionProps {
  onOpenEnquiry: (context?: string) => void;
}

export function BondEscapeSection({ onOpenEnquiry }: BondEscapeSectionProps) {
  return (
    <section
      id="bond-escape"
      className="relative overflow-hidden bg-[#141C1A] py-24 text-[#F6F9F8] lg:py-32"
    >
      {/* Full-width lodge photo with dark overlay */}
      <div className="pointer-events-none absolute inset-0">
        <img
          src="/images/escape-lodge-bg.jpg"
          alt="Luxury alpine lodge overlooking Lake Wakatipu and Southern Alps"
          loading="lazy"
          className="h-full w-full object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(20, 28, 26, 0.78) 0%, rgba(20, 28, 26, 0.68) 45%, rgba(20, 28, 26, 0.92) 100%)',
          }}
        />
      </div>

      <div className="page-container relative z-10">
        {/* Top narrative block: 52px serif headline, short body text, outlined button */}
        <div className="max-w-xl">
          <p className="font-sans text-[12px] font-bold uppercase tracking-[0.28em] text-[#DDE8E7]">
            Bond Escape
          </p>
          <h2 className="mt-4 font-serif text-[40px] font-semibold leading-[1.08] text-[#F6F9F8] sm:text-[52px]">
            More than a journey.
          </h2>
          <p className="mt-5 font-sans text-[15px] font-medium leading-[1.75] text-[#DDE8E7]/95">
            Seamless private ground coordination paired with New Zealand’s most secluded lodges, alpine wellness retreats, and championship golf — curated discreetly through one point of contact.
          </p>

          <div className="mt-8">
            <button
              type="button"
              onClick={() => onOpenEnquiry('Bond Escape — Curated South Island Itinerary')}
              className="inline-flex h-12 items-center justify-center border border-[#DDE8E7] bg-transparent px-8 font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-[#DDE8E7] transition-[background-color,color,transform] duration-150 hover:bg-[#DDE8E7] hover:text-[#141C1A] active:scale-[0.98] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DDE8E7]"
            >
              Explore Bond Escape
            </button>
          </div>
        </div>

        {/* Four strips with small spaced captions */}
        <div className="mt-16 grid grid-cols-2 gap-5 lg:mt-20 lg:grid-cols-4 lg:gap-6">
          {ESCAPE_STRIPS.map((strip) => (
            <figure key={strip.id} className="group">
              <div className="overflow-hidden border border-[#DDE8E7]/20 bg-[#141C1A]">
                <img
                  src={strip.image}
                  alt={strip.imageAlt}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>
              <figcaption className="mt-3 font-sans text-[10px] font-semibold uppercase tracking-[0.24em] text-[#DDE8E7]/90">
                {strip.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

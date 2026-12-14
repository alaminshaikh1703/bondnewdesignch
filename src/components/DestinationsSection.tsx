import { ArrowUpRight } from 'lucide-react';
import { DESTINATIONS } from '../data/content';

interface DestinationsSectionProps {
  onEnquireDestination: (destinationName: string) => void;
}

export function DestinationsSection({ onEnquireDestination }: DestinationsSectionProps) {
  return (
    <section id="destinations" className="bg-[#F6F9F8] py-24 lg:py-32">
      <div className="page-container">
        {/* Section header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-sans text-[12px] font-bold uppercase tracking-[0.26em] text-[#1F4D3F]">
              Destinations
            </p>
            <h2 className="mt-4 font-serif text-[36px] font-semibold leading-[1.12] text-[#1F4D3F] sm:text-[44px]">
              Discover the South Island, Privately.
            </h2>
          </div>
          <p className="max-w-sm font-sans text-[14px] font-medium leading-relaxed text-[#33453F]">
            Tailored point-to-point transfers and private overland journeys across New Zealand’s most celebrated landscapes.
          </p>
        </div>

        {/* Four portrait cards */}
        <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {DESTINATIONS.map((dest) => (
            <article key={dest.id} className="group flex flex-col">
              <div className="overflow-hidden bg-[#E4EEEC]">
                <img
                  src={dest.image}
                  alt={dest.imageAlt}
                  loading="lazy"
                  className="aspect-[3/4] w-full object-cover outline outline-1 -outline-offset-1 outline-black/10 transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>

              <div className="mt-5 flex flex-1 flex-col">
                <p className="font-sans text-[10.5px] font-bold uppercase tracking-[0.22em] text-[#1F4D3F]/85">
                  {dest.travelTime}
                </p>
                <h3 className="mt-2 font-serif text-[21px] font-semibold leading-snug text-[#1F4D3F]">
                  {dest.name}
                </h3>
                <p className="mt-2.5 flex-1 font-sans text-[13.5px] font-medium leading-[1.65] text-[#33453F]">
                  {dest.description}
                </p>

                <div className="mt-5 pt-2">
                  <button
                    type="button"
                    onClick={() => onEnquireDestination(dest.name)}
                    className="group/btn inline-flex items-center gap-1.5 border-b border-[#1F4D3F]/35 pb-0.5 font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-[#1F4D3F] transition-colors hover:border-[#1F4D3F] cursor-pointer"
                  >
                    <span>Enquire</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

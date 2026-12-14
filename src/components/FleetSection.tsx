import { ArrowUpRight } from 'lucide-react';
import { FLEET_VEHICLES } from '../data/content';

interface FleetSectionProps {
  onEnquireVehicle: (vehicleName: string) => void;
}

export function FleetSection({ onEnquireVehicle }: FleetSectionProps) {
  return (
    <section id="fleet" className="bg-[#141C1A] py-24 text-[#F6F9F8] lg:py-32">
      <div className="page-container">
        {/* Centred heading */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-sans text-[12px] font-bold uppercase tracking-[0.26em] text-[#DDE8E7]/85">
            The Fleet
          </p>
          <h2 className="mt-4 font-serif text-[36px] font-semibold leading-[1.12] text-[#F6F9F8] sm:text-[44px]">
            The Fleet, Considered.
          </h2>
          <p className="mt-4 font-sans text-[14px] font-medium leading-relaxed text-[#B7C8C4]">
            Late-model luxury vehicles maintained to a meticulous standard for New Zealand’s alpine and urban roads.
          </p>
        </div>

        {/* Three vehicle columns */}
        <div className="mt-16 grid grid-cols-1 gap-10 md:grid-cols-3 lg:gap-10">
          {FLEET_VEHICLES.map((vehicle) => (
            <article key={vehicle.id} className="group flex flex-col">
              {/* Vehicle image frame */}
              <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#DDE8E7]/12 bg-[#1A2421]">
                {vehicle.useStudioBackdrop ? (
                  <>
                    <img
                      src="/images/studio-backdrop.png"
                      alt=""
                      aria-hidden="true"
                      className="h-full w-full object-cover opacity-80"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#141C1A]/65 via-transparent to-[#141C1A]/20" />
                    <div className="absolute inset-0 flex items-center justify-center p-6">
                      <img
                        src={vehicle.image}
                        alt={vehicle.imageAlt}
                        loading="lazy"
                        className="max-h-full w-full object-contain drop-shadow-[0_14px_20px_rgba(0,0,0,0.65)] transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                  </>
                ) : (
                  <img
                    src={vehicle.image}
                    alt={vehicle.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover outline outline-1 -outline-offset-1 outline-white/10 transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                )}
              </div>

              {/* Vehicle details: 24px serif near-white, 13px sage-grey promise, short rule, small sage capacity */}
              <div className="mt-6 flex flex-1 flex-col">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-serif text-[25px] font-semibold leading-snug text-[#F6F9F8]">
                    {vehicle.name}
                  </h3>
                  <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-[#B7C8C4]">
                    {vehicle.model}
                  </span>
                </div>

                <p className="mt-2.5 flex-1 font-sans text-[13.5px] font-medium leading-[1.65] text-[#B7C8C4]">
                  {vehicle.promise}
                </p>

                <div className="my-4 h-px w-8 bg-[#DDE8E7]/50" aria-hidden="true" />

                <p className="font-sans text-[12.5px] font-semibold tracking-[0.04em] text-[#DDE8E7]">
                  {vehicle.capacity}
                </p>

                <div className="mt-5">
                  <button
                    type="button"
                    onClick={() => onEnquireVehicle(`${vehicle.name} (${vehicle.model})`)}
                    className="group/btn inline-flex items-center gap-1.5 border-b border-[#DDE8E7]/35 pb-0.5 font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-[#DDE8E7] transition-colors hover:border-[#DDE8E7] hover:text-white cursor-pointer"
                  >
                    <span>Enquire</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Fleet note */}
        <p className="mt-14 border-t border-[#DDE8E7]/12 pt-8 text-center font-sans text-[12px] tracking-[0.04em] text-[#9EB0AC]">
          All vehicles include chilled New Zealand spring water, high-speed Wi-Fi, ski &amp; golf luggage accommodation, and child seats upon request.
        </p>
      </div>
    </section>
  );
}

import { NAV_LINKS } from '../data/content';

interface FooterSectionProps {
  onOpenEnquiry: (context?: string) => void;
}

export function FooterSection({ onOpenEnquiry }: FooterSectionProps) {
  return (
    <footer className="bg-[#141C1A] text-[#F6F9F8]">
      {/* Closing Call to Action: 42px serif headline, two buttons (one filled, one outlined) */}
      <div className="page-container py-24 text-center lg:py-28">
        <p className="font-sans text-[12px] font-bold uppercase tracking-[0.26em] text-[#DDE8E7]/85">
          Private Concierge · 24/7
        </p>
        <h2 className="mt-4 font-serif text-[36px] font-semibold leading-[1.12] text-[#F6F9F8] sm:text-[42px]">
          Your Journey Begins Here.
        </h2>
        <p className="mx-auto mt-4 max-w-lg font-sans text-[14px] font-medium leading-relaxed text-[#B7C8C4]">
          Share your arrival details or South Island itinerary, and our concierge team will prepare a tailored proposal with transparent fixed pricing.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          {/* Filled sage button */}
          <button
            type="button"
            onClick={() => onOpenEnquiry('Private Chauffeur Reservation')}
            className="inline-flex h-12 min-w-[190px] items-center justify-center bg-[#DDE8E7] px-8 font-sans text-[12px] font-semibold uppercase tracking-[0.18em] text-[#141C1A] transition-[background-color,transform] duration-150 hover:bg-white active:scale-[0.98] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DDE8E7]"
          >
            Enquire Now
          </button>

          {/* Outlined sage button */}
          <a
            href="tel:+6434420000"
            className="inline-flex h-12 min-w-[190px] items-center justify-center border border-[#DDE8E7]/60 bg-transparent px-8 font-sans text-[12px] font-semibold uppercase tracking-[0.18em] text-[#DDE8E7] transition-[border-color,background-color,color,transform] duration-150 hover:border-[#DDE8E7] hover:bg-[#DDE8E7]/10 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DDE8E7]"
          >
            Speak With Us
          </a>
        </div>
      </div>

      {/* Footer navigation & brand */}
      <div className="border-t border-[#DDE8E7]/12">
        <div className="page-container py-16">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
            {/* Brand column: 20px serif brand name */}
            <div className="md:col-span-4">
              <a href="#top" className="inline-flex items-baseline gap-2">
                <span className="font-serif text-[21px] font-semibold tracking-[0.06em] text-[#F6F9F8]">
                  BOND
                </span>
                <span className="font-sans text-[9.5px] font-bold uppercase tracking-[0.28em] text-[#DDE8E7]/90">
                  CHAUFFEUR
                </span>
              </a>
              <p className="mt-4 max-w-xs font-sans text-[13px] font-medium leading-relaxed text-[#B7C8C4]">
                Private chauffeur services across Queenstown, the South Island, and New Zealand’s premier destinations.
              </p>
            </div>

            {/* Links: Navigation */}
            <div className="md:col-span-2">
              <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-[#DDE8E7]">
                Explore
              </h3>
              <ul className="mt-4 space-y-2.5">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="font-sans text-[13px] text-[#9EB0AC] transition-colors hover:text-[#DDE8E7]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Links: Services */}
            <div className="md:col-span-3">
              <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-[#DDE8E7]">
                Services
              </h3>
              <ul className="mt-4 space-y-2.5 font-sans text-[13px] text-[#9EB0AC]">
                <li>
                  <a href="#services" className="transition-colors hover:text-[#DDE8E7]">
                    Airport Arrivals &amp; Departures
                  </a>
                </li>
                <li>
                  <a href="#services" className="transition-colors hover:text-[#DDE8E7]">
                    Chauffeur at Your Disposal
                  </a>
                </li>
                <li>
                  <a href="#services" className="transition-colors hover:text-[#DDE8E7]">
                    South Island Journeys
                  </a>
                </li>
                <li>
                  <a href="#services" className="transition-colors hover:text-[#DDE8E7]">
                    Corporate &amp; Private Clients
                  </a>
                </li>
              </ul>
            </div>

            {/* Concierge contact */}
            <div className="md:col-span-3">
              <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-[#DDE8E7]">
                Concierge
              </h3>
              <ul className="mt-4 space-y-2.5 font-sans text-[13px] text-[#9EB0AC]">
                <li>Queenstown &amp; Auckland, New Zealand</li>
                <li>
                  <a
                    href="mailto:concierge@bondchauffeur.co.nz"
                    className="transition-colors hover:text-[#DDE8E7]"
                  >
                    concierge@bondchauffeur.co.nz
                  </a>
                </li>
                <li>
                  <a href="tel:+6434420000" className="transition-colors hover:text-[#DDE8E7]">
                    +64 3 442 0000
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#DDE8E7]/10 pt-8 font-sans text-[12px] text-[#9EB0AC]/80 sm:flex-row sm:items-center">
            <p>© {new Date().getFullYear()} Bond Chauffeur New Zealand. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <a href="#top" className="transition-colors hover:text-[#DDE8E7]">
                Privacy Policy
              </a>
              <a href="#top" className="transition-colors hover:text-[#DDE8E7]">
                Terms of Carriage
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

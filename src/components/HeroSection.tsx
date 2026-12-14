import { ArrowRight } from 'lucide-react';
import { EnquiryPanel, type QuickEnquiryPayload } from './EnquiryPanel';

interface HeroSectionProps {
  onOpenEnquiry: (context?: string) => void;
  onQuickEnquiry: (payload: QuickEnquiryPayload) => void;
}

export function HeroSection({ onOpenEnquiry, onQuickEnquiry }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative flex min-h-[860px] flex-col justify-between overflow-hidden bg-[#141C1A] pt-28 pb-14 lg:min-h-[920px] lg:pt-36 lg:pb-16"
    >
      {/* Full-bleed background photograph with directional left-to-right shadow gradient */}
      <div className="pointer-events-none absolute inset-0">
        <img
          src="/images/hero-chauffeur.webp"
          alt="Bond Chauffeur luxury black sedan arrival in New Zealand"
          className="h-full w-full object-cover object-center"
        />
        {/* Primary left-to-right gradient: dark on left behind typography, gradually clearing toward the right */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(20, 28, 26, 0.90) 0%, rgba(20, 28, 26, 0.72) 32%, rgba(20, 28, 26, 0.34) 60%, rgba(20, 28, 26, 0.06) 100%)',
          }}
        />
        {/* Subtle bottom & top edge vignette for nav and booking bar contrast without dimming the right side */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(20, 28, 26, 0.42) 0%, rgba(20, 28, 26, 0) 24%, rgba(20, 28, 26, 0) 74%, rgba(20, 28, 26, 0.68) 100%)',
          }}
        />
      </div>

      {/* Main editorial hero content */}
      <div className="page-container relative z-10 pt-8 lg:pt-12">
        <div className="max-w-3xl">
          {/* Small uppercase descriptor */}
          <p className="font-sans text-[12px] font-semibold uppercase tracking-[0.26em] text-[#DDE8E7]">
            Private Chauffeur · Queenstown &amp; New Zealand
          </p>

          {/* Very large serif headline (~76px, two lines) */}
          <h1 className="mt-5 font-serif text-[52px] font-semibold leading-[1.03] tracking-[-0.015em] text-[#F6F9F8] sm:text-[66px] lg:text-[76px]">
            Every Journey.
            <br />
            Considered.
          </h1>

          {/* 19px sans supporting line */}
          <p className="mt-6 max-w-xl font-sans text-[17px] font-medium leading-relaxed text-[#DDE8E7]/95 sm:text-[19px]">
            Private chauffeur services across Queenstown, the South Island, and New Zealand’s finest lodges and private terminals.
          </p>

          {/* Filled sage button + plain text link */}
          <div className="mt-9 flex flex-wrap items-center gap-7">
            <button
              type="button"
              onClick={() => onOpenEnquiry('Private Chauffeur Enquiry')}
              className="inline-flex h-12 items-center justify-center bg-[#DDE8E7] px-8 font-sans text-[12px] font-semibold uppercase tracking-[0.18em] text-[#141C1A] transition-[background-color,transform] duration-150 hover:bg-white active:scale-[0.98] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DDE8E7]"
            >
              Request a Chauffeur
            </button>
            <a
              href="#fleet"
              className="group inline-flex items-center gap-2 font-sans text-[14px] font-medium text-[#DDE8E7] transition-colors hover:text-white focus:outline-none focus-visible:underline underline-offset-4"
            >
              <span>Explore our fleet</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </div>

      {/* Dark charcoal Enquiry Panel anchored cleanly inside the lower hero */}
      <div className="page-container relative z-10 mt-10 lg:mt-12">
        <EnquiryPanel onSubmitEnquiry={onQuickEnquiry} />
      </div>
    </section>
  );
}

import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/content';

interface ServicesSectionProps {
  onEnquireService: (serviceTitle: string) => void;
}

interface ServiceRowProps {
  service: ServiceItem;
  index: number;
  onEnquireService: (serviceTitle: string) => void;
}

function ServiceRow({ service, index, onEnquireService }: ServiceRowProps) {
  const rowRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = rowRef.current;
    if (!el) return;

    const revealObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            revealObserver.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.18, rootMargin: '0px 0px -60px 0px' }
    );

    revealObserver.observe(el);
    return () => revealObserver.disconnect();
  }, []);

  const imageOnLeft = index % 2 === 1;

  return (
    <article
      id={`service-${service.id}`}
      ref={rowRef}
      className="grid scroll-mt-32 grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-12 xl:gap-16"
    >
      {/* Text column with staggered editorial reveal */}
      <div
        className={`flex flex-col justify-center ${
          imageOnLeft ? 'lg:order-2' : 'lg:order-1'
        }`}
      >
        <div className="max-w-md">
          <div
            data-visible={visible}
            style={{ transitionDelay: '0ms' }}
            className="reveal-rule mb-4 h-px w-10 bg-[#1F4D3F]"
            aria-hidden="true"
          />

          <h3
            data-visible={visible}
            style={{ transitionDelay: '90ms' }}
            className="reveal-up font-serif text-[30px] font-semibold leading-[1.18] text-[#1F4D3F] sm:text-[34px]"
          >
            {service.title}
          </h3>

          <p
            data-visible={visible}
            style={{ transitionDelay: '170ms' }}
            className="reveal-up mt-3.5 font-sans text-[14px] font-medium leading-[1.7] text-[#24342F]"
          >
            {service.description}
          </p>

          <div
            data-visible={visible}
            style={{ transitionDelay: '250ms' }}
            className="reveal-up mt-7"
          >
            <button
              type="button"
              onClick={() => onEnquireService(service.title)}
              className="group inline-flex h-11 items-center justify-center gap-2.5 bg-[#1F4D3F] px-7 font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-[#DDE8E7] transition-[background-color,box-shadow,transform] duration-200 ease-out hover:bg-[#173B30] hover:shadow-[0_10px_24px_rgba(31,77,63,0.22)] active:scale-[0.97] active:duration-100 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1F4D3F] focus-visible:ring-offset-2 focus-visible:ring-offset-[#E4EEEC]"
            >
              <span>Arrange Your Journey</span>
              <ArrowRight
                aria-hidden="true"
                className="h-3.5 w-3.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1"
              />
            </button>
          </div>
        </div>
      </div>

      {/* Photo column with curtain clip-path reveal + scale settle + gentle hover depth */}
      <div className={imageOnLeft ? 'lg:order-1' : 'lg:order-2'}>
        <div
          data-visible={visible}
          style={{ transitionDelay: '60ms' }}
          className="reveal-media group relative overflow-hidden bg-[#141C1A]/8 shadow-[0_12px_36px_rgba(20,28,26,0.08)] transition-shadow duration-500 hover:shadow-[0_22px_50px_rgba(20,28,26,0.16)]"
        >
          <img
            src={service.image}
            alt={service.imageAlt}
            loading="lazy"
            className="reveal-media-img aspect-[16/10] w-full object-cover outline outline-1 -outline-offset-1 outline-black/10"
          />

          {/* Subtle luxury hover vignette & title label */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141C1A]/50 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-4 left-4 translate-y-2 opacity-0 transition-[opacity,transform] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-hover:opacity-100"
          >
            <span className="inline-flex items-center bg-[#141C1A]/80 px-3.5 py-1.5 font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-[#DDE8E7] backdrop-blur-sm">
              {service.title}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}

export function ServicesSection({ onEnquireService }: ServicesSectionProps) {
  const headerRef = useRef<HTMLDivElement>(null);
  const [headerVisible, setHeaderVisible] = useState(false);

  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setHeaderVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="services" className="bg-[#E4EEEC] py-24 lg:py-32">
      <div className="page-container">
        {/* Centered section header */}
        <div ref={headerRef} className="mx-auto max-w-2xl text-center">
          <p
            data-visible={headerVisible}
            style={{ transitionDelay: '0ms' }}
            className="reveal-up font-sans text-[12px] font-bold uppercase tracking-[0.26em] text-[#1F4D3F]"
          >
            Our Services
          </p>
          <h2
            data-visible={headerVisible}
            style={{ transitionDelay: '100ms' }}
            className="reveal-up mt-4 font-serif text-[36px] font-semibold leading-[1.1] text-[#1F4D3F] sm:text-[44px]"
          >
            Private Mobility,
            <br />
            Thoughtfully Arranged.
          </h2>
        </div>

        {/* Equal 2-column alternating rows with smooth scroll-reveal animations */}
        <div className="mt-14 space-y-16 lg:mt-20 lg:space-y-24">
          {SERVICES.map((service, index) => (
            <ServiceRow
              key={service.id}
              service={service}
              index={index}
              onEnquireService={onEnquireService}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

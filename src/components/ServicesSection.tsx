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
  onBecomeActive: (id: string) => void;
}

function ServiceRow({
  service,
  index,
  onEnquireService,
  onBecomeActive,
}: ServiceRowProps) {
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

    const activeObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            onBecomeActive(service.id);
          }
        }
      },
      { threshold: 0.48 }
    );

    revealObserver.observe(el);
    activeObserver.observe(el);

    return () => {
      revealObserver.disconnect();
      activeObserver.disconnect();
    };
  }, [service.id, onBecomeActive]);

  const imageOnLeft = index % 2 === 1;

  return (
    <article
      id={`service-${service.id}`}
      ref={rowRef}
      className="grid scroll-mt-32 grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-12 xl:gap-16"
    >
      {/* Text column with staggered Apple-style editorial reveal */}
      <div
        className={`flex flex-col justify-center ${
          imageOnLeft ? 'lg:order-2' : 'lg:order-1'
        }`}
      >
        <div className="max-w-md">
          <span
            data-visible={visible}
            style={{ transitionDelay: '0ms' }}
            className="reveal-up inline-block font-serif text-[19px] font-semibold leading-none text-[#1F4D3F] font-tabular"
          >
            {service.numeral}
          </span>

          <div
            data-visible={visible}
            style={{ transitionDelay: '90ms' }}
            className="reveal-rule my-3.5 h-px w-10 bg-[#1F4D3F]"
            aria-hidden="true"
          />

          <h3
            data-visible={visible}
            style={{ transitionDelay: '150ms' }}
            className="reveal-up font-serif text-[30px] font-semibold leading-[1.18] text-[#1F4D3F] sm:text-[34px]"
          >
            {service.title}
          </h3>

          <p
            data-visible={visible}
            style={{ transitionDelay: '220ms' }}
            className="reveal-up mt-3.5 font-sans text-[14px] font-medium leading-[1.7] text-[#24342F]"
          >
            {service.description}
          </p>

          <div
            data-visible={visible}
            style={{ transitionDelay: '290ms' }}
            className="reveal-up mt-7"
          >
            <button
              type="button"
              onClick={() => onEnquireService(service.title)}
              className="group inline-flex h-11 items-center justify-center gap-2.5 bg-[#1F4D3F] px-7 font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-[#DDE8E7] transition-[background-color,box-shadow,transform] duration-200 ease-out hover:bg-[#173B30] hover:shadow-[0_10px_24px_rgba(31,77,63,0.22)] active:scale-[0.97] active:
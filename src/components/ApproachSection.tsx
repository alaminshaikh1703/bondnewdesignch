import { APPROACH_PILLARS } from '../data/content';

export function ApproachSection() {
  return (
    <section id="approach" className="bg-[#F6F9F8] py-24 lg:py-32">
      <div className="page-container">
        {/* Centred label and 44px emerald serif heading */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-sans text-[12px] font-bold uppercase tracking-[0.26em] text-[#1F4D3F]">
            The Bond Approach
          </p>
          <h2 className="mt-4 font-serif text-[36px] font-semibold leading-[1.12] text-[#1F4D3F] sm:text-[44px]">
            A More Considered Way to Travel.
          </h2>
          <p className="mt-4 font-sans text-[15px] font-medium leading-relaxed text-[#33453F]">
            Quiet preparation, refined vehicles, and local insight — designed around the rhythm of your itinerary.
          </p>
        </div>

        {/* Three columns: serif numeral, short line, 22px serif title, 14px body text */}
        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3 lg:gap-10">
          {APPROACH_PILLARS.map((pillar) => (
            <article
              key={pillar.numeral}
              className="border border-[#1F4D3F]/10 bg-white/80 p-8 transition-[border-color,box-shadow] duration-200 hover:border-[#1F4D3F]/25 hover:shadow-sm lg:p-10"
            >
              <span className="font-serif text-[26px] font-semibold leading-none text-[#1F4D3F] font-tabular">
                {pillar.numeral}
              </span>
              <div className="my-5 h-px w-10 bg-[#1F4D3F]/60" aria-hidden="true" />
              <h3 className="font-serif text-[23px] font-semibold leading-snug text-[#1F4D3F]">
                {pillar.title}
              </h3>
              <p className="mt-3.5 font-sans text-[14px] font-medium leading-[1.7] text-[#33453F]">
                {pillar.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

import { THOUGHTFUL_DETAILS } from '../data/content';

export function ThoughtfulDetailsSection() {
  return (
    <section id="thoughtful-details" className="bg-[#E4EEEC] py-20 lg:py-28">
      <div className="page-container">
        <div className="max-w-xl">
          <p className="font-sans text-[12px] font-bold uppercase tracking-[0.26em] text-[#1F4D3F]">
            Thoughtful Details
          </p>
          <h2 className="mt-4 font-serif text-[34px] font-semibold leading-[1.12] text-[#1F4D3F] sm:text-[40px]">
            Beyond the Journey.
          </h2>
        </div>

        {/* Two columns on a pale band, each with a thin top rule, 24px serif title, one line of body text */}
        <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-2 lg:gap-16">
          {THOUGHTFUL_DETAILS.map((detail) => (
            <article
              key={detail.id}
              className="border-t border-[#1F4D3F] pt-6"
            >
              <h3 className="font-serif text-[25px] font-semibold leading-snug text-[#1F4D3F]">
                {detail.title}
              </h3>
              <p className="mt-2.5 font-sans text-[14px] font-medium leading-relaxed text-[#24342F]">
                {detail.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

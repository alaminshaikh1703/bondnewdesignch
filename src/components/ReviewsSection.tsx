import { Star } from 'lucide-react';
import { REVIEWS } from '../data/content';

export function ReviewsSection() {
  return (
    <section id="reviews" className="bg-[#F6F9F8] py-24 lg:py-32">
      <div className="page-container">
        {/* Centred 36px serif heading */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-sans text-[12px] font-bold uppercase tracking-[0.26em] text-[#1F4D3F]">
            Client Reflections
          </p>
          <h2 className="mt-3 font-serif text-[32px] font-semibold leading-[1.15] text-[#1F4D3F] sm:text-[36px]">
            Trusted by Discerning Travellers.
          </h2>
        </div>

        {/* Live widget container with verified summary & guest cards */}
        <div
          data-widget="bond-reviews-live"
          className="mt-12 border border-[#1F4D3F]/12 bg-white p-6 sm:p-8 lg:p-10"
        >
          {/* Rating summary header */}
          <div className="flex flex-col items-start justify-between gap-4 border-b border-[#1F4D3F]/10 pb-6 sm:flex-row sm:items-center">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1 text-[#1F4D3F]" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-[#1F4D3F] text-[#1F4D3F]" />
                ))}
              </div>
              <div className="font-sans text-[13px] text-[#1C2724]">
                <span className="font-semibold font-tabular">5.0</span>
                <span className="mx-1.5 text-[#4A5B56]">·</span>
                <span className="text-[#4A5B56]">Rated Excellent across verified private clients</span>
              </div>
            </div>

            <span className="inline-flex items-center gap-2 border border-[#1F4D3F]/20 bg-[#F6F9F8] px-3 py-1.5 font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-[#1F4D3F]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#1F4D3F]" aria-hidden="true" />
              Live Review Feed
            </span>
          </div>

          {/* Review cards */}
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {REVIEWS.map((review) => (
              <article
                key={review.id}
                className="flex flex-col justify-between border border-[#1F4D3F]/10 bg-[#F6F9F8]/70 p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-0.5 text-[#1F4D3F]" aria-label="5 stars">
                      {Array.from({ length: review.rating }).map((_, idx) => (
                        <Star key={idx} className="h-3.5 w-3.5 fill-[#1F4D3F] text-[#1F4D3F]" />
                      ))}
                    </div>
                    <span className="font-sans text-[11px] text-[#4A5B56]">{review.date}</span>
                  </div>

                  <h3 className="mt-4 font-serif text-[21px] font-semibold leading-snug text-[#1F4D3F]">
                    “{review.title}”
                  </h3>
                  <p className="mt-2.5 font-sans text-[13.5px] font-medium leading-[1.7] text-[#33453F]">
                    {review.quote}
                  </p>
                </div>

                <footer className="mt-6 border-t border-[#1F4D3F]/10 pt-4">
                  <p className="font-sans text-[13px] font-semibold text-[#1C2724]">
                    {review.author}
                  </p>
                  <p className="mt-0.5 font-sans text-[11px] uppercase tracking-[0.14em] text-[#4A5B56]">
                    {review.origin} · {review.service}
                  </p>
                </footer>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

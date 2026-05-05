import { type AppConfig } from '../../types/config';

interface MarqueeReviewsProps {
  data: AppConfig['marqueeReviews'];
  config: AppConfig;
}

export default function MarqueeReviews({ data }: MarqueeReviewsProps) {
  return (
    <section className="overflow-hidden bg-white py-16">
      <div className="mx-auto mb-10 max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <h3 className="text-xl font-semibold text-gray-900">
          Trusted by the best teams
        </h3>
        <p className="mt-2 text-sm text-gray-500">
          Join thousands of developers shipping better software, faster.
        </p>
      </div>

      <div className="relative flex overflow-x-hidden">
        <div className="animate-marquee flex shrink-0 items-stretch gap-4 py-4 pr-4">
          {[...data, ...data].map((review, index) => (
            <div
              key={`${review.username}-${index}`}
              className="flex w-[320px] shrink-0 flex-col rounded-2xl border border-gray-100 bg-white p-6 shadow-sm"
            >
              <div className="flex items-center gap-3">
                <img
                  src={review.img}
                  alt={review.name}
                  className="h-9 w-9 rounded-full"
                />
                <div>
                  <p className="text-sm font-semibold text-gray-900">{review.name}</p>
                  <p className="text-xs text-gray-500">{review.username}</p>
                </div>
              </div>
              <p className="mt-3 text-sm leading-6 text-gray-600">{review.body}</p>
            </div>
          ))}
        </div>
        <div className="animate-marquee flex shrink-0 items-stretch gap-4 py-4 pr-4" aria-hidden="true">
          {[...data, ...data].map((review, index) => (
            <div
              key={`dup-${review.username}-${index}`}
              className="flex w-[320px] shrink-0 flex-col rounded-2xl border border-gray-100 bg-white p-6 shadow-sm"
            >
              <div className="flex items-center gap-3">
                <img
                  src={review.img}
                  alt={review.name}
                  className="h-9 w-9 rounded-full"
                />
                <div>
                  <p className="text-sm font-semibold text-gray-900">{review.name}</p>
                  <p className="text-xs text-gray-500">{review.username}</p>
                </div>
              </div>
              <p className="mt-3 text-sm leading-6 text-gray-600">{review.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { type AppConfig } from '../../types/config';

interface TestimonialsProps {
  data: AppConfig['testimonials'];
  config: AppConfig;
}

export default function Testimonials({ data }: TestimonialsProps) {
  return (
    <section className="bg-[#FAFAFA] px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <span className="inline-flex items-center rounded-full bg-[#F4F3FF] px-3 py-1 text-xs font-medium text-[#5B4DFF] ring-1 ring-inset ring-[#5B4DFF]/20">
            {data.badge}
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            {data.title}{' '}
            <span className="text-[#5B4DFF]">{data.titleAccent}</span>
          </h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            {data.subtitle}
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {data.reviews.map((review) => (
            <div
              key={review.username}
              className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm"
            >
              <div className="flex items-center gap-3">
                <img
                  src={review.img}
                  alt={review.name}
                  className="h-10 w-10 rounded-full"
                />
                <div>
                  <p className="text-sm font-semibold text-gray-900">{review.name}</p>
                  <p className="text-xs text-gray-500">{review.username}</p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-6 text-gray-600">{review.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

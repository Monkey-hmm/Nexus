import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import { type AppConfig } from '../../types/config';

interface BouncyCardsProps {
  data: AppConfig['bouncyCards'];
  config: AppConfig;
}

export default function BouncyCards({ data }: BouncyCardsProps) {
  return (
    <section className="bg-[#FAFAFA] px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            {data.title}{' '}
            <span className="text-[#5B4DFF]">{data.titleAccent}</span>
          </h2>
          <Link
            to={data.ctaHref}
            className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#5B4DFF] hover:text-[#4A3EE6] transition-colors"
          >
            {data.cta}
            <ArrowRight size={16} />
          </Link>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {data.cards.map((card) => (
            <div
              key={card.title}
              className="group relative overflow-hidden rounded-2xl bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
            >
              <div
                className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${card.gradientFrom} ${card.gradientTo}`}
              />
              <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                {card.demoLabel}
              </p>
              <h3 className="mt-4 text-lg font-semibold text-gray-900">
                {card.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

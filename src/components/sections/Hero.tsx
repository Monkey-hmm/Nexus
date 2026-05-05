import { Link } from 'react-router';
import { ArrowRight, Play } from 'lucide-react';
import { type AppConfig } from '../../types/config';

interface HeroProps {
  data: AppConfig['hero'];
  config: AppConfig;
}

export default function Hero({ data }: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-white px-4 py-20 sm:px-6 lg:px-8">
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-[600px] w-[800px] -translate-x-1/2 rounded-full bg-[#5B4DFF]/5 blur-3xl" />
      </div>

      <div className="mx-auto max-w-4xl text-center">
        <span className="inline-flex items-center rounded-full bg-[#F4F3FF] px-3 py-1 text-xs font-medium text-[#5B4DFF] ring-1 ring-inset ring-[#5B4DFF]/20">
          {data.badge}
        </span>

        <h1 className="mt-6 text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
          {data.title}{' '}
          <span className="text-[#5B4DFF]">{data.titleAccent}</span>
        </h1>

        <p className="mt-6 text-lg leading-8 text-gray-600 max-w-2xl mx-auto">
          {data.subtitle}
        </p>

        <div className="mt-10 flex items-center justify-center gap-x-6">
          <Link
            to={data.ctaPrimaryHref}
            className="inline-flex items-center gap-2 rounded-xl bg-[#5B4DFF] px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#4A3EE6] transition-colors"
          >
            {data.ctaPrimary}
            <ArrowRight size={16} />
          </Link>
          <Link
            to={data.ctaSecondaryHref}
            className="inline-flex items-center gap-2 text-sm font-semibold leading-6 text-gray-900 hover:text-[#5B4DFF] transition-colors"
          >
            <Play size={16} />
            {data.ctaSecondary}
          </Link>
        </div>

        <p className="mt-8 text-xs text-gray-400">{data.socialProof}</p>
      </div>
    </section>
  );
}

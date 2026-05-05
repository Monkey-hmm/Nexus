import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import { type AppConfig } from '../../types/config';

interface CtaSectionProps {
  data: AppConfig['cta'];
  config: AppConfig;
}

export default function CtaSection({ data }: CtaSectionProps) {
  return (
    <section className="bg-[#5B4DFF] px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          {data.title}
        </h2>
        <p className="mt-4 text-lg text-white/80">
          {data.subtitle}
        </p>
        <div className="mt-10 flex items-center justify-center gap-x-6">
          <Link
            to={data.ctaPrimaryHref}
            className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-[#5B4DFF] shadow-sm hover:bg-gray-50 transition-colors"
          >
            {data.ctaPrimary}
            <ArrowRight size={16} />
          </Link>
          <Link
            to={data.ctaSecondaryHref}
            className="text-sm font-semibold leading-6 text-white hover:text-white/80 transition-colors"
          >
            {data.ctaSecondary}
          </Link>
        </div>
      </div>
    </section>
  );
}

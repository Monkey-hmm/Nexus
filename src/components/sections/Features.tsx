import { type AppConfig } from '../../types/config';
import { DynamicIcon } from '../../lib/iconMap';

interface FeaturesProps {
  data: AppConfig['features'];
  config: AppConfig;
}

export default function Features({ data }: FeaturesProps) {
  return (
    <section id="features" className="bg-white px-4 py-24 sm:px-6 lg:px-8">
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

        <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {data.items.map((item) => (
            <div
              key={item.title}
              className="group relative rounded-2xl border border-gray-100 bg-white p-8 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F4F3FF] text-[#5B4DFF] group-hover:bg-[#5B4DFF] group-hover:text-white transition-colors">
                <DynamicIcon name={item.icon} size={24} />
              </div>
              <h3 className="mt-6 text-lg font-semibold text-gray-900">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-gray-600">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

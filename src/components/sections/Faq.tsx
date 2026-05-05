import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { type AppConfig } from '../../types/config';

interface FaqProps {
  data: AppConfig['faq'];
  config: AppConfig;
}

export default function Faq({ data }: FaqProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-white px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <div className="text-center">
          <span className="inline-flex items-center rounded-full bg-[#F4F3FF] px-3 py-1 text-xs font-medium text-[#5B4DFF] ring-1 ring-inset ring-[#5B4DFF]/20">
            {data.badge}
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            {data.title}{' '}
            <span className="text-[#5B4DFF]">{data.titleAccent}</span>
          </h2>
        </div>

        <div className="mt-12 divide-y divide-gray-100 border border-gray-100 rounded-2xl bg-white overflow-hidden">
          {data.items.map((item, index) => (
            <div key={index}>
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="flex w-full items-center justify-between px-6 py-5 text-left hover:bg-gray-50 transition-colors"
              >
                <span className="text-sm font-semibold text-gray-900">{item.q}</span>
                <ChevronDown
                  size={18}
                  className={`shrink-0 text-gray-400 transition-transform ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openIndex === index && (
                <div className="px-6 pb-5">
                  <p className="text-sm leading-7 text-gray-600">{item.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

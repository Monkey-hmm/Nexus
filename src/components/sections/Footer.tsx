import { Link } from 'react-router';
import { type AppConfig } from '../../types/config';

interface FooterProps {
  data: AppConfig['footer'];
  config: AppConfig;
}

export default function Footer({ data }: FooterProps) {
  return (
    <footer className="border-t border-gray-100 bg-white px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#5B4DFF] text-white font-bold">
                {data.brand[0]}
              </div>
              <span className="text-lg font-semibold text-gray-900">{data.brand}</span>
            </Link>
            <p className="mt-3 text-sm text-gray-500">{data.tagline}</p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-3">
            {data.groups.map((group) => (
              <div key={group.title}>
                <h3 className="text-sm font-semibold text-gray-900">{group.title}</h3>
                <ul className="mt-4 space-y-3">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        to={link.href}
                        className="text-sm text-gray-600 hover:text-[#5B4DFF] transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 border-t border-gray-100 pt-8 text-center">
          <p className="text-sm text-gray-500">{data.copyright}</p>
        </div>
      </div>
    </footer>
  );
}

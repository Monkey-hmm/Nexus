import { useState } from 'react';
import { Link } from 'react-router';
import { Menu, X } from 'lucide-react';
import { type AppConfig } from '../../types/config';

interface NavbarProps {
  data: AppConfig['nav'];
  config: AppConfig;
}

export default function Navbar({ data, config }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/10 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#5B4DFF] text-white font-bold">
            {config.brand.siteName[0]}
          </div>
          <span className="text-lg font-semibold text-gray-900">{config.brand.siteName}</span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {data.links.map((link) => (
            <Link
              key={link.label}
              to={link.href}
              className="text-sm font-medium text-gray-600 hover:text-[#5B4DFF] transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-4 md:flex">
          <Link
            to={data.loginHref}
            className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
          >
            {data.login}
          </Link>
          <Link
            to={data.ctaHref}
            className="rounded-lg bg-[#5B4DFF] px-4 py-2 text-sm font-medium text-white hover:bg-[#4A3EE6] transition-colors"
          >
            {data.cta}
          </Link>
        </div>

        <button
          className="md:hidden text-gray-700"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white px-4 py-4 space-y-3">
          {data.links.map((link) => (
            <Link
              key={link.label}
              to={link.href}
              className="block text-sm font-medium text-gray-600 hover:text-[#5B4DFF]"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link
            to={data.loginHref}
            className="block text-sm font-medium text-gray-600"
            onClick={() => setMobileOpen(false)}
          >
            {data.login}
          </Link>
          <Link
            to={data.ctaHref}
            className="block w-full rounded-lg bg-[#5B4DFF] px-4 py-2 text-center text-sm font-medium text-white"
            onClick={() => setMobileOpen(false)}
          >
            {data.cta}
          </Link>
        </div>
      )}
    </nav>
  );
}

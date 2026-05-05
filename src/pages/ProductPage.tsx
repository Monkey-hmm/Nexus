import { useState, useEffect } from 'react';
import { Link } from 'react-router';
import { config } from '../types/config';
import Navbar from '../components/sections/Navbar';
import Footer from '../components/sections/Footer';

export default function ProductPage() {
  const targetDate = new Date(config.countdown.targetDate).getTime();
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now();
      const diff = targetDate - now;
      if (diff <= 0) {
        clearInterval(interval);
        return;
      }
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [targetDate]);

  return (
    <div className="min-h-screen bg-white">
      <Navbar data={config.nav} config={config} />
      <main>
        <div className="relative overflow-hidden bg-[#5B4DFF] px-4 py-24 text-center sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
            {config.productPage.launchHeader}
          </h1>
          <p className="mt-4 text-lg text-white/80 max-w-2xl mx-auto">
            {config.productPage.launchSub}
          </p>

          <div className="mt-12 flex items-center justify-center gap-4">
            {config.countdown.units.map((unit) => {
              const value =
                unit.unit === 'Day'
                  ? timeLeft.days
                  : unit.unit === 'Hour'
                  ? timeLeft.hours
                  : unit.unit === 'Minute'
                  ? timeLeft.minutes
                  : timeLeft.seconds;
              return (
                <div key={unit.unit} className="flex flex-col items-center">
                  <div className="flex h-20 w-16 items-center justify-center rounded-xl bg-white/10 text-2xl font-bold text-white sm:h-24 sm:w-20 sm:text-3xl">
                    {String(value).padStart(2, '0')}
                  </div>
                  <span className="mt-2 text-xs text-white/60">{unit.label}</span>
                </div>
              );
            })}
          </div>

          <div className="mt-10">
            <Link
              to="/signup"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-[#5B4DFF] shadow-sm hover:bg-gray-50 transition-colors"
            >
              Get Early Access
            </Link>
          </div>
        </div>

        <section className="px-4 py-24 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="text-3xl font-bold text-gray-900">Ecosystem Integration</h2>
            <p className="mt-4 text-gray-600">
              Nexus works seamlessly with your favorite tools and frameworks.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-6">
              {config.iconCloud.iconSlugs.slice(0, 12).map((slug) => (
                <div
                  key={slug}
                  className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#FAFAFA] border border-gray-100 text-xs font-medium text-gray-600 capitalize"
                >
                  {slug.replace(/dotjs|dot/, ' ').slice(0, 8)}
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer data={config.footer} config={config} />
    </div>
  );
}

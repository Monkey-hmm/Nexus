import { config } from '../types/config';
import Navbar from '../components/sections/Navbar';
import Footer from '../components/sections/Footer';
import Pricing from '../components/sections/Pricing';
import CtaSection from '../components/sections/CtaSection';

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar data={config.nav} config={config} />
      <main>
        <div className="bg-white px-4 py-16 text-center sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
            Simple, transparent pricing
          </h1>
          <p className="mt-4 text-lg text-gray-600">
            Choose the perfect plan for your team's size and deployment needs.
          </p>
        </div>
        <Pricing data={config.pricing} config={config} />
        <CtaSection data={config.cta} config={config} />
      </main>
      <Footer data={config.footer} config={config} />
    </div>
  );
}

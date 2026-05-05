import { config } from '../types/config';
import { renderSections } from '../lib/componentRegistry';
import Navbar from '../components/sections/Navbar';
import Footer from '../components/sections/Footer';

const homeSections = [
  'hero',
  'marqueeReviews',
  'features',
  'bouncyCards',
  'testimonials',
  'pricing',
  'faq',
  'cta',
];

export default function Home() {
  const sections = renderSections(homeSections, config);

  return (
    <div className="min-h-screen bg-white">
      <Navbar data={config.nav} config={config} />
      <main>
        {sections.map(({ key, Component, data }) => (
          <Component key={key} data={data} config={config} />
        ))}
      </main>
      <Footer data={config.footer} config={config} />
    </div>
  );
}

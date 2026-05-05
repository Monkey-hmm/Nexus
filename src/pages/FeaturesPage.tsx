import { Zap, Shield, Code, Globe, Sparkles, Layers } from 'lucide-react';
import { config } from '../types/config';
import Navbar from '../components/sections/Navbar';
import Footer from '../components/sections/Footer';

export default function FeaturesPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar data={config.nav} config={config} />
      <main>
        <div className="bg-white px-4 py-16 text-center sm:px-6 lg:px-8">
          <span className="inline-flex items-center rounded-full bg-[#F4F3FF] px-3 py-1 text-xs font-medium text-[#5B4DFF] ring-1 ring-inset ring-[#5B4DFF]/20">
            Product
          </span>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
            Product Features
          </h1>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Explore the powerful tools that make Nexus the best CI/CD platform.
          </p>
        </div>

        <section className="px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
              <div className="rounded-2xl bg-[#FAFAFA] p-8">
                <h3 className="text-xl font-semibold text-gray-900">
                  {config.featuresPage.developerTitle}
                </h3>
                <p className="mt-4 text-gray-600">{config.featuresPage.developerDesc}</p>
              </div>
              <div className="rounded-2xl bg-[#FAFAFA] p-8">
                <h3 className="text-xl font-semibold text-gray-900">
                  {config.featuresPage.integrationTitle}
                </h3>
                <p className="mt-4 text-gray-600">{config.featuresPage.integrationDesc}</p>
              </div>
            </div>
          </div>
        </section>

        <section className="px-4 py-16 sm:px-6 lg:px-8 bg-[#FAFAFA]">
          <div className="mx-auto max-w-7xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900">Core Capabilities</h2>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {config.features.items.map((item) => {
                const iconMap: Record<string, React.ReactNode> = {
                  Zap: <Zap className="h-6 w-6" />,
                  Shield: <Shield className="h-6 w-6" />,
                  Code: <Code className="h-6 w-6" />,
                  Globe: <Globe className="h-6 w-6" />,
                  Sparkles: <Sparkles className="h-6 w-6" />,
                  Layers: <Layers className="h-6 w-6" />,
                };
                return (
                  <div key={item.title} className="rounded-2xl bg-white p-6 shadow-sm border border-gray-100">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F4F3FF] text-[#5B4DFF]">
                      {iconMap[item.icon] || <Zap className="h-6 w-6" />}
                    </div>
                    <h3 className="mt-4 text-lg font-semibold text-gray-900">{item.title}</h3>
                    <p className="mt-2 text-sm text-gray-600">{item.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>
      <Footer data={config.footer} config={config} />
    </div>
  );
}

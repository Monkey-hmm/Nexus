import { type FC } from 'react';
import { type AppConfig } from '../types/config';

import Navbar from '../components/sections/Navbar';
import Hero from '../components/sections/Hero';
import Features from '../components/sections/Features';
import Pricing from '../components/sections/Pricing';
import Testimonials from '../components/sections/Testimonials';
import Faq from '../components/sections/Faq';
import Footer from '../components/sections/Footer';
import CtaSection from '../components/sections/CtaSection';
import MarqueeReviews from '../components/sections/MarqueeReviews';
import BouncyCards from '../components/sections/BouncyCards';
import CodeDemo from '../components/sections/CodeDemo';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnyComponent = FC<any>;

export const componentRegistry: Record<string, AnyComponent> = {
  nav: Navbar,
  hero: Hero,
  features: Features,
  pricing: Pricing,
  testimonials: Testimonials,
  faq: Faq,
  footer: Footer,
  cta: CtaSection,
  marqueeReviews: MarqueeReviews,
  bouncyCards: BouncyCards,
  codeDemo: CodeDemo,
};

export function getSectionComponent(key: string): AnyComponent | undefined {
  return componentRegistry[key];
}

export function renderSections(keys: string[], cfg: AppConfig): { key: string; Component: AnyComponent; data: unknown }[] {
  const result: { key: string; Component: AnyComponent; data: unknown }[] = [];
  for (const key of keys) {
    const Component = getSectionComponent(key);
    if (!Component) continue;
    const data = cfg[key];
    if (data === undefined || data === null) continue;
    result.push({ key, Component, data });
  }
  return result;
}

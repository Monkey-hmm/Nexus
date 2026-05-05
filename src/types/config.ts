import configJson from '../../customise.json';

export interface BrandConfig {
  siteName: string;
  siteTagline: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface NavConfig {
  links: NavLink[];
  cta: string;
  ctaHref: string;
  login: string;
  loginHref: string;
}

export interface DockNavItem {
  href: string;
  icon: string;
  label: string;
}

export interface HeroConfig {
  badge: string;
  title: string;
  titleAccent: string;
  subtitle: string;
  ctaPrimary: string;
  ctaPrimaryHref: string;
  ctaSecondary: string;
  ctaSecondaryHref: string;
  socialProof: string;
}

export interface FeatureItem {
  icon: string;
  title: string;
  description: string;
}

export interface FeaturesConfig {
  badge: string;
  title: string;
  titleAccent: string;
  subtitle: string;
  items: FeatureItem[];
}

export interface PricingPlan {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  cta: string;
  popular: boolean;
}

export interface PricingConfig {
  badge: string;
  title: string;
  titleAccent: string;
  subtitle: string;
  launchHeader: string;
  launchSub: string;
  pricingTitle: string;
  pricingSubtitle: string;
  plans: PricingPlan[];
  popularBadge: string;
}

export interface TestimonialReview {
  name: string;
  username: string;
  role?: string;
  body: string;
  img: string;
}

export interface TestimonialsConfig {
  badge: string;
  title: string;
  titleAccent: string;
  subtitle: string;
  reviews: TestimonialReview[];
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface FaqConfig {
  badge: string;
  title: string;
  titleAccent: string;
  items: FaqItem[];
}

export interface FooterGroup {
  title: string;
  links: NavLink[];
}

export interface FooterConfig {
  brand: string;
  tagline: string;
  copyright: string;
  groups: FooterGroup[];
}

export interface AuthFormConfig {
  title: string;
  subtitle: string;
  emailLabel: string;
  emailPlaceholder: string;
  passwordLabel: string;
  passwordPlaceholder: string;
  nameLabel?: string;
  namePlaceholder?: string;
  submit: string;
  forgotPassword?: string;
  switchText: string;
  switchLink: string;
  switchHref: string;
  divider: string;
  socialGoogle: string;
  socialGithub: string;
}

export interface AuthConfig {
  login: AuthFormConfig;
  signup: AuthFormConfig;
}

export interface DashboardStat {
  label: string;
  value: string;
  change: string;
  trend: 'up' | 'down';
}

export interface DashboardNavItem {
  label: string;
  icon: string;
  href: string;
}

export interface DashboardConfig {
  sidebarTitle: string;
  sidebarNav: DashboardNavItem[];
  sidebarGroupLabel: string;
  headerTitle: string;
  headerSubtitle: string;
  stats: DashboardStat[];
  statsCompareLabel: string;
  chartTitle: string;
  chartData: { month: string; revenue: number }[];
  recentTitle: string;
  recentColumns: string[];
  recentItems: { name: string; email: string; amount: string; status: string }[];
}

export interface MarqueeReview {
  name: string;
  username: string;
  body: string;
  img: string;
}

export interface BouncyCard {
  title: string;
  demoLabel: string;
  gradientFrom: string;
  gradientTo: string;
}

export interface BouncyCardsConfig {
  title: string;
  titleAccent: string;
  cta: string;
  ctaHref: string;
  cards: BouncyCard[];
}

export interface CodeDemoConfig {
  fileName: string;
  language: string;
  containerSize: string;
  codeSnippet: string;
}

export interface CtaConfig {
  title: string;
  subtitle: string;
  ctaPrimary: string;
  ctaPrimaryHref: string;
  ctaSecondary: string;
  ctaSecondaryHref: string;
}

export interface CountdownUnit {
  unit: string;
  label: string;
}

export interface CountdownConfig {
  targetDate: string;
  units: CountdownUnit[];
}

export interface ProductPageConfig {
  launchHeader: string;
  launchSub: string;
}

export interface FeaturesPageConfig {
  headerTitle: string;
  headerSubtitle: string;
  developerTitle: string;
  developerDesc: string;
  integrationTitle: string;
  integrationDesc: string;
}

export interface IconCloudConfig {
  iconSlugs: string[];
}

export interface MetadataConfig {
  title: string;
  description: string;
}

export interface AppConfig {
  brand: BrandConfig;
  brandColors: Record<string, Record<string, string>>;
  nav: NavConfig;
  navDropdown: Record<string, unknown>;
  dockNav: DockNavItem[];
  hero: HeroConfig;
  features: FeaturesConfig;
  pricing: PricingConfig;
  testimonials: TestimonialsConfig;
  faq: FaqConfig;
  footer: FooterConfig;
  cta: CtaConfig;
  auth: AuthConfig;
  dashboard: DashboardConfig;
  marqueeReviews: MarqueeReview[];
  bouncyCards: BouncyCardsConfig;
  codeDemo: CodeDemoConfig;
  countdown: CountdownConfig;
  productPage: ProductPageConfig;
  featuresPage: FeaturesPageConfig;
  iconCloud: IconCloudConfig;
  metadata: MetadataConfig;
  [key: string]: unknown;
}

export const config = configJson as AppConfig;

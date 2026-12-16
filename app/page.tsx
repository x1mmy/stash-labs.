import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { MobileBookBar } from '@/components/MobileBookBar';
import { CostCalculator } from '@/components/landing/CostCalculator';
import { BookSection } from '@/components/BookForm';
import {
  Clients,
  Familiar,
  HomeFaq,
  HomeHero,
  HoursTeaser,
  HowWeWork,
  Products,
  StayOn,
  Who,
  Work,
} from '@/components/landing/Home';
import { HOME_FAQ, faqJsonLd } from '@/lib/faq';

const NAV = [
  { href: '#how', label: 'How we work' },
  { href: '#work', label: 'Our work' },
  { href: '#products', label: 'Products' },
  { href: '#faq', label: 'FAQ' },
];

export default function Home() {
  return (
    <>
      <SiteHeader logoHref="#top" links={NAV} />
      <main>
        <HomeHero />
        <Clients />
        <CostCalculator />
        <Familiar />
        <HowWeWork />
        <StayOn />
        <HoursTeaser />
        <Work />
        <Products />
        <Who />
        <HomeFaq />
        <BookSection />
      </main>
      <SiteFooter />
      <MobileBookBar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(HOME_FAQ)) }}
      />
    </>
  );
}

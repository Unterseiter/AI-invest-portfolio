import { useRef } from 'react';
import { useSectionSnap } from '@/shared/hooks/useSectionSnap';
import HeroSection from './sections/HeroSection/HeroSection';
import SocialProofSection from './sections/SocialProofSection/SocialProofSection';
import FeaturesSection from './sections/FeaturesSection/FeaturesSection';
import HowItWorksSection from './sections/HowItWorksSection/HowItWorksSection';
import DemoSection from './sections/DemoSection/DemoSection';
import TestimonialsSection from './sections/TestimonialsSection/TestimonialsSection';
import PricingSection from './sections/PricingSection/PricingSection';
import FAQSection from './sections/FAQSection/FAQSection';
import CTASection from './sections/CTASection/CTASection';
import Footer from '@/shared/ui/Footer';
import styles from './Landing.module.scss';

export default function Landing() {
  // Точки пейджинга: верх страницы добавляется хуком автоматически,
  // сюда — начала остальных сегментов (порядок не важен, хук сортирует).
  const proofRef = useRef(null); // сегмент «Ключевые факты»
  const featuresRef = useRef(null); // сегмент «Что вы получаете»
  const hiwRef = useRef(null); // сегмент «Порядок действий»
  const demoRef = useRef(null); // сегмент «Демо»
  const testimonialsRef = useRef(null); // сегмент «Отзывы»
  const pricingRef = useRef(null); // сегмент «Тарифы»
  const faqRef = useRef(null); // сегмент «FAQ»
  const ctaRef = useRef(null); // сегмент «Финальный призыв»

  // Массив пересоздаётся каждый рендер — хук перевешивает слушателей.
  // Для статичной страницы это незаметно; если станет важно — оберни в useMemo.
  useSectionSnap(
    [proofRef, featuresRef, hiwRef, demoRef, testimonialsRef, pricingRef, faqRef, ctaRef],
    { duration: 850 },
  );

  return (
    <div className={styles.page}>
      <HeroSection />
      <div className={styles.rest}>
        <SocialProofSection ref={proofRef} />
        <FeaturesSection ref={featuresRef} />
        <HowItWorksSection ref={hiwRef} />
        <DemoSection ref={demoRef} />
        <TestimonialsSection ref={testimonialsRef} />
        <PricingSection ref={pricingRef} />
        <FAQSection ref={faqRef} />
        <CTASection ref={ctaRef} />
      </div>
      <Footer />
    </div>
  );
}

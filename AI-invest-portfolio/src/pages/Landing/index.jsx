import { useRef } from 'react';
import { useSectionSnap } from '@/shared/hooks/useSectionSnap';
import HeroSection from './sections/HeroSection/HeroSection';
import SocialProofSection from './sections/SocialProofSection/SocialProofSection';
import FeaturesSection from './sections/FeaturesSection/FeaturesSection';
import HowItWorksSection from './sections/HowItWorksSection/HowItWorksSection';
import DemoSection from './sections/DemoSection/DemoSection';
import styles from './Landing.module.scss';

export default function Landing() {
  // Точки пейджинга: верх страницы добавляется хуком автоматически,
  // сюда — начала остальных сегментов (порядок не важен, хук сортирует).
  const proofRef = useRef(null); // сегмент «Ключевые факты»
  const featuresRef = useRef(null); // сегмент «Что вы получаете»
  const hiwRef = useRef(null);
  const demoRef = useRef(null);

  // Массив пересоздаётся каждый рендер — хук перевешивает слушателей.
  // Для статичной страницы это незаметно; если станет важно — оберни в useMemo.
  useSectionSnap([proofRef, featuresRef, hiwRef, demoRef], { duration: 850 });

  return (
    <div className={styles.page}>
      <HeroSection />
      <div className={styles.rest}>
        <SocialProofSection ref={proofRef} />
        <FeaturesSection ref={featuresRef} />
        <HowItWorksSection ref={hiwRef} />
        <DemoSection ref={demoRef} /> {/* Демонстрация для пользователя - демка (?) */}
        {/* <TestimonialsSection ref={ } /> //отзывы пользователей (?) */}
        {/* <PricingSection ref={ } /> //Цены и условия*/}
        {/* <FAQSection ref={ } /> //FAQ */}
        {/* <CTASection ref={ } /> //Финальный призыв воспользоваться (?) */}
        {/* <Footer ref={ } /> //Глобальный подвал*/}
      </div>
    </div>
  );
}

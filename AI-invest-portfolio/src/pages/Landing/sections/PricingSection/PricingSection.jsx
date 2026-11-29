import { Link } from 'react-router-dom';
import styles from './PricingSection.module.scss';

// Цены — заглушки, финальные условия будут позже
const PLANS = [
  {
    id: 'free',
    name: 'Старт',
    price: '0 ₽',
    period: 'навсегда',
    features: ['1 портфель', 'Базовый AI-прогноз', 'Локальное хранение данных'],
    highlighted: false,
  },
  {
    id: 'pro',
    name: 'Про',
    price: '499 ₽',
    period: 'в месяц',
    features: ['Неограниченно портфелей', 'Расширенная модель прогноза', 'История прогнозов и сравнение'],
    highlighted: true,
  },
  {
    id: 'team',
    name: 'Команда',
    price: 'По запросу',
    period: '',
    features: ['Общие портфели', 'Приоритетная поддержка', 'Индивидуальные условия'],
    highlighted: false,
  },
];

export default function PricingSection({ ref }) {
  return (
    <section ref={ref} className={styles.section} aria-labelledby="pricing-title">
      <div className={styles.inner}>
        <header className={styles.header}>
          <span className={styles.eyebrow}>Тарифы</span>
          <h2 id="pricing-title" className={styles.title}>
            Цены и условия
          </h2>
          <p className={styles.subtitle}>
            Начните бесплатно. Платные тарифы — когда понадобится больше.
          </p>
        </header>

        <ul className={styles.grid}>
          {PLANS.map(({ id, name, price, period, features, highlighted }) => (
            <li key={id} className={`${styles.plan} ${highlighted ? styles.highlighted : ''}`}>
              <div className={styles.planHeader}>
                <span className={styles.planName}>{name}</span>
                <span className={styles.planPrice}>
                  {price}
                  {period && <span className={styles.planPeriod}> / {period}</span>}
                </span>
              </div>
              <ul className={styles.planFeatures}>
                {features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
              <Link to="/auth?mode=register" className={styles.planCta}>
                Начать
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

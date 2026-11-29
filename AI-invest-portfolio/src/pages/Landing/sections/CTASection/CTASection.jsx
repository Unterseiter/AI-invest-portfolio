import { Link } from 'react-router-dom';
import styles from './CTASection.module.scss';

export default function CTASection({ ref }) {
  return (
    <section ref={ref} className={styles.section} aria-labelledby="cta-title">
      <div className={styles.inner}>
        <span className={styles.eyebrow}>Начните сейчас</span>
        <h2 id="cta-title" className={styles.title}>
          Посмотрите, куда движется ваш портфель
        </h2>
        <p className={styles.subtitle}>
          Бесплатный старт, данные остаются у вас. Регистрация займёт меньше минуты.
        </p>
        <div className={styles.ctaGroup}>
          <Link to="/auth?mode=register" className={styles.ctaPrimary}>
            Попробовать бесплатно
          </Link>
          <Link to="/auth" className={styles.ctaSecondary}>
            Уже есть аккаунт
          </Link>
        </div>
      </div>
    </section>
  );
}

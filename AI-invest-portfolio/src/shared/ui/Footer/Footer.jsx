import { Link } from 'react-router-dom';
import styles from './Footer.module.scss';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <span className={styles.brand}>AI Invest Portfolio</span>
        <nav className={styles.nav} aria-label="Подвал">
          <Link to="/">Главная</Link>
          <Link to="/auth">Войти</Link>
        </nav>
        <span className={styles.copy}>© 2026 AI Invest Portfolio</span>
      </div>
    </footer>
  );
}

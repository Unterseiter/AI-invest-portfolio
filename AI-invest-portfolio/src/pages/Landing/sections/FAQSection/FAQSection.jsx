import styles from './FAQSection.module.scss';

const FAQS = [
  {
    id: 'faq-advice',
    question: 'Это финансовый совет?',
    answer:
      'Нет. AI-прогноз — это ориентир, а не рекомендация к покупке или продаже. Мы даём инструмент для анализа, а решения принимаете вы сами.',
  },
  {
    id: 'faq-data',
    question: 'Куда сохраняются данные моего портфеля?',
    answer:
      'Локально, в вашем браузере. Мы не отправляем позиции на сервер и не передаём их третьим лицам.',
  },
  {
    id: 'faq-broker',
    question: 'Нужно ли подключать брокерский счёт?',
    answer:
      'Нет. Активы вводятся вручную. Сделки вы совершаете у своего брокера, а сервис помогает наблюдать и сопоставлять прогнозы.',
  },
  {
    id: 'faq-accuracy',
    question: 'Насколько точен прогноз?',
    answer:
      'Модель работает с вероятностями, а не гарантиями. Точность зависит от рынка и горизонта прогноза — сервис честно показывает, на что можно опираться, а на что нет.',
  },
  {
    id: 'faq-free',
    question: 'Можно ли попробовать бесплатно?',
    answer:
      'Да. Базовый тариф бесплатен навсегда: один портфель и базовый прогноз без ограничения по времени.',
  },
];

export default function FAQSection({ ref }) {
  return (
    <section ref={ref} className={styles.section} aria-labelledby="faq-title">
      <div className={styles.inner}>
        <header className={styles.header}>
          <span className={styles.eyebrow}>FAQ</span>
          <h2 id="faq-title" className={styles.title}>
            Частые вопросы
          </h2>
          <p className={styles.subtitle}>
            Коротко о том, что спрашивают чаще всего.
          </p>
        </header>

        <div className={styles.list}>
          {FAQS.map(({ id, question, answer }) => (
            <details key={id} className={styles.item}>
              <summary className={styles.question}>{question}</summary>
              <p className={styles.answer}>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

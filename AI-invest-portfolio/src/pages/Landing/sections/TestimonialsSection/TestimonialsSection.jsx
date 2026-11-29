import styles from './TestimonialsSection.module.scss';

const TESTIMONIALS = [
  {
    id: 't1',
    name: 'Александр',
    role: 'Частный инвестор',
    text: 'Перестал принимать решения на эмоциях. Прогноз — не готовый ответ, а отправная точка для собственных рассуждений.',
  },
  {
    id: 't2',
    name: 'Марина',
    role: 'Начинающий инвестор',
    text: 'Нравится, что не нужно подключать брокерский счёт. Ввожу позиции вручную и спокойно смотрю, куда движется портфель.',
  },
  {
    id: 't3',
    name: 'Дмитрий',
    role: 'Инженер',
    text: 'Данные хранятся локально — для меня это принципиально. Инструмент честно показывает, что это ориентир, а не гарантия.',
  },
];

export default function TestimonialsSection({ ref }) {
  return (
    <section ref={ref} className={styles.section} aria-labelledby="testimonials-title">
      <div className={styles.inner}>
        <header className={styles.header}>
          <span className={styles.eyebrow}>Отзывы</span>
          <h2 id="testimonials-title" className={styles.title}>
            Что говорят пользователи
          </h2>
          <p className={styles.subtitle}>
            Истории тех, кто уже использует AI-ассистент в своих решениях.
          </p>
        </header>

        <ul className={styles.grid}>
          {TESTIMONIALS.map(({ id, name, role, text }) => (
            <li key={id} className={styles.item}>
              <blockquote className={styles.quote}>{text}</blockquote>
              <div className={styles.author}>
                <span className={styles.name}>{name}</span>
                <span className={styles.role}>{role}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

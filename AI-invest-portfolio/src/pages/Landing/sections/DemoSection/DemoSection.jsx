import styles from './DemoSection.module.scss';

export default function DemoSection({ ref }) {
  return (
    <section ref={ref} className={styles.section} aria-labelledby="demo-title">
      <div className={styles.inner}>
        <header className={styles.header}>
          <span className={styles.eyebrow}>Демо-версия</span>
          <h2 id="features-title" className={styles.title}>
            Демоверсия нейросети
          </h2>
          <p className={styles.subtitle}>
            Демка что покажет на старом графике, допустим за январь 2025 как происходит прогноз и насколько он точен, буквально думаю можно заготовить несколько готовых ответов графиков что будут просто рандомно присылать на три-четыре актива
          <br />
          Ее можно поместить думаю где то справа от самого описания демки и сделать какой-нибудль функционал. Тип полностью это будет график и несколько кнопок с выбором актива или чтото еще, хз пока что.
          </p>
        </header>
      </div>
    </section>
  );
}

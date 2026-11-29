import styles from './HowItWorksSection.module.scss';

const HIW = [
  {
    id: '1',
    title: 'Укажите активы',
    description: 'Укажите активы за которыми хотите вести наблюдение'
  },
  {
    id: '2',
    title: 'Наблюдайте и прогнозируйте',
    description: 'Ведите наблюдение за активами, что указали. Если сомневаетесь в собственном прогнозе, сравните с прогнозом нашей нейросети'
  },
  {
    id: '3',
    title: 'Действуйте',
    description: 'Беря в учет рассчеты что провела наша нейросеть и вы сами, покупайте тот или иной актив на своем брокерском аккаунте'
  },
  // {
  //   id: '',
  //   title: '',
  //   description: ''
  // },
]

export default function HowItWorksSection({ ref }) {
  return (

    <section ref={ref} className={styles.section} aria-labelledby="Как пользоваться товаром">
      <div className={styles.inner}>
        
        <header className={styles.header}>
          <span className={styles.eyebrow}>Как работать с "Ассистентом Трейдера"</span>
          <h2 id="how_it_works-title" className={styles.title}>
            Порядок действий
          </h2>
          <p className={styles.subtitle}>
            Действия, что сделают ваш портфель удобным
          </p>
        </header>

        <ul className={styles.grid}>
          {HIW.map(({ id, title, description }, index) => (
            <li key={id} className={styles.item}>
              <span className={styles.cardIndex} aria-hidden="false">
                {id}
              </span>
              <h3 className={styles.cardTitle}>{title}</h3>
              <p className={styles.cardText}>{description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
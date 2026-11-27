import SectionTitle from '../../ui/SectionTitle/SectionTitle.jsx';
import { cases } from '../../../data/content.js';
import styles from './Cases.module.css';

export default function Cases() {
  return (
    <section id="cases" className={styles.cases} aria-labelledby="cases-title">
      <div className="container">
        <SectionTitle id="cases-title">{cases.title}</SectionTitle>
        <ul className={styles.grid}>
          {cases.items.map((item) => (
            <li key={item.title}>
              <article className={styles.card}>
                {item.image ? (
                  <img src={item.image} alt={item.title} className={styles.thumb} />
                ) : (
                  <div className={styles.thumb} aria-hidden="true" />
                )}
                <h3 className={styles.title}>{item.title}</h3>
                <p className={styles.description}>{item.description}</p>
                <p className={styles.price}>{item.price}</p>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

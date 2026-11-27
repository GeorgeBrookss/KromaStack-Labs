import SectionTitle from '../../ui/SectionTitle/SectionTitle.jsx';
import { process } from '../../../data/content.js';
import styles from './Process.module.css';

export default function Process() {
  return (
    <section id="processo" className={styles.process} aria-labelledby="processo-title">
      <div className="container">
        <SectionTitle id="processo-title" tone="light">
          {process.title}
        </SectionTitle>
        <ol className={styles.grid}>
          {process.steps.map((step) => (
            <li key={step.title} className={styles.card}>
              <img src={step.icon} alt="" className={styles.icon} />
              <h3 className={styles.cardTitle}>{step.title}</h3>
              <div className={styles.cardText}>
                <p>{step.intro}</p>
                <ul className={styles.list}>
                  {step.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

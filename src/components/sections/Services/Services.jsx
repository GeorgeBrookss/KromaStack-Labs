import SectionTitle from '../../ui/SectionTitle/SectionTitle.jsx';
import { services } from '../../../data/content.js';
import styles from './Services.module.css';

export default function Services() {
  return (
    <section id="servicos" className={styles.services} aria-labelledby="servicos-title">
      <div className="container">
        <SectionTitle id="servicos-title" tone="light">
          {services.title}
        </SectionTitle>
        <ul className={styles.grid}>
          {services.items.map((item) => (
            <li key={item.title} className={styles.card}>
              <img src={item.icon} alt="" className={styles.icon} />
              <h3 className={styles.cardTitle}>{item.title}</h3>
              <p className={styles.cardText}>{item.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

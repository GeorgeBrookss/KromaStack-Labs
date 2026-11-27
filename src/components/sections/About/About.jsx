import SectionTitle from '../../ui/SectionTitle/SectionTitle.jsx';
import { about } from '../../../data/content.js';
import styles from './About.module.css';

export default function About() {
  return (
    <section id="sobre" className={styles.about} aria-labelledby="sobre-title">
      <div className="container">
        <SectionTitle id="sobre-title">{about.title}</SectionTitle>
        <div className={styles.text}>
          {about.paragraphs.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>
      </div>
    </section>
  );
}

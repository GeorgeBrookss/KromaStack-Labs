import Button from '../../ui/Button/Button.jsx';
import SectionTitle from '../../ui/SectionTitle/SectionTitle.jsx';
import bubble from '../../../assets/cta/chat-bubble.png';
import { contactCta } from '../../../data/content.js';
import styles from './ContactCta.module.css';

export default function ContactCta({ onStartProject }) {
  return (
    <section id="contato" className={styles.cta} aria-labelledby="contato-title">
      <div className={`container ${styles.inner}`}>
        <div className={styles.content}>
          <SectionTitle id="contato-title">{contactCta.title}</SectionTitle>
          <p className={styles.description}>{contactCta.description}</p>
          <Button variant="outline" className={styles.button} onClick={onStartProject} aria-haspopup="dialog">
            {contactCta.cta}
          </Button>
        </div>
        <img src={bubble} alt="" className={styles.bubble} />
      </div>
    </section>
  );
}

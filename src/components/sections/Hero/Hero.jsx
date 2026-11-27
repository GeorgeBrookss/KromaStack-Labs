import Button from '../../ui/Button/Button.jsx';
import HeroVisual from './HeroVisual.jsx';
import { hero } from '../../../data/content.js';
import styles from './Hero.module.css';

export default function Hero({ onStartProject }) {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.frame}>
        <div className={styles.grid}>
          <div className={styles.content}>
            <h1 id="hero-title" className={styles.title}>
              Criamos produtos digitais <br className={styles.desktopBreak} />
              do <span className={styles.accent}>design</span> ao <span className={styles.accent}>código</span>
            </h1>
            <p className={styles.description}>{hero.description}</p>
            <Button variant="outline" className={styles.cta} onClick={onStartProject} aria-haspopup="dialog">
              {hero.cta}
            </Button>
          </div>
          <HeroVisual className={styles.visual} />
        </div>
      </div>
    </section>
  );
}

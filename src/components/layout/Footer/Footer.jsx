import Logo from '../../ui/Logo/Logo.jsx';
import Icon from '../../ui/Icon/Icon.jsx';
import { footer, social } from '../../../data/content.js';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.top}>
          <Logo height={32} className={styles.logo} />
          <ul className={styles.social}>
            <li>
              <a href={social.email} className={styles.socialLink} aria-label="Enviar e-mail">
                <Icon name="mail" size={32} />
              </a>
            </li>
            <li>
              <a href={social.linkedin} className={styles.socialLink} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn (abre em nova aba)">
                <Icon name="linkedin" size={32} />
              </a>
            </li>
          </ul>
        </div>
        <p className={styles.copyright}>{footer.copyright}</p>
      </div>
    </footer>
  );
}

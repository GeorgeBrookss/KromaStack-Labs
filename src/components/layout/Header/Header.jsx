import { useEffect, useRef, useState } from 'react';
import Logo from '../../ui/Logo/Logo.jsx';
import Button from '../../ui/Button/Button.jsx';
import Icon from '../../ui/Icon/Icon.jsx';
import { navLinks, contactLink } from '../../../data/content.js';
import styles from './Header.module.css';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false);
    const onClick = (e) => headerRef.current && !headerRef.current.contains(e.target) && setMenuOpen(false);
    const mq = window.matchMedia('(min-width: 768px)');
    const onMq = (e) => e.matches && setMenuOpen(false);
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onClick);
    mq.addEventListener('change', onMq);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onClick);
      mq.removeEventListener('change', onMq);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header ref={headerRef} className={styles.header}>
      <div className={styles.bar}>
        <a href="#topo" className={styles.logo} aria-label="KromaStack Labs, voltar ao início">
          <Logo height={32} className={styles.logoImg} />
        </a>

        <nav className={styles.nav} aria-label="Navegação principal">
          <ul className={styles.navList}>
            {navLinks.map((link) => (
              <li key={link.href}>
                <Button variant="ghost" href={link.href}>
                  {link.label}
                </Button>
              </li>
            ))}
            <li>
              <Button variant="outline" href={contactLink.href}>
                {contactLink.label}
              </Button>
            </li>
          </ul>
        </nav>

        <button
          type="button"
          className={styles.burger}
          aria-expanded={menuOpen}
          aria-controls="menu-mobile"
          aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          onClick={() => setMenuOpen((v) => !v)}
        >
          <Icon name="menu" size={24} />
        </button>
      </div>

      <nav id="menu-mobile" className={styles.panel} data-open={menuOpen} aria-label="Navegação principal (mobile)" hidden={!menuOpen}>
        <ul className={styles.panelList}>
          {navLinks.map((link) => (
            <li key={link.href}>
              <Button variant="ghost" href={link.href} onClick={closeMenu}>
                {link.label}
              </Button>
            </li>
          ))}
          <li>
            <Button variant="outline" href={contactLink.href} onClick={closeMenu}>
              {contactLink.label}
            </Button>
          </li>
        </ul>
      </nav>
    </header>
  );
}

import styles from './SectionTitle.module.css';

export default function SectionTitle({ id, tone = 'dark', className = '', children }) {
  return (
    <h2 id={id} className={[styles.title, styles[tone], className].join(' ')}>
      {children}
    </h2>
  );
}

import imgUx from '../../../assets/hero/hero-ux.png';
import imgUi from '../../../assets/hero/hero-ui.png';
import imgCode from '../../../assets/hero/hero-code.png';
import cursor from '../../../assets/hero/cursor.png';
import styles from './HeroVisual.module.css';

/**
 * Composição do hero reproduzida em unidades do Figma (1u = 1px no frame de 1440).
 * x/y/w/h: moldura cinza | ix/iy/iw/ih: foto dentro da moldura.
 */
const frames = [
  { src: imgUx, alt: 'Notebook e tablet com wireframes sobre a mesa', x: 60, y: 94, w: 249, h: 174, ix: 11, iy: 14, iw: 228, ih: 146 },
  { src: imgUi, alt: 'Monitor exibindo uma interface em edição', x: 361, y: 237, w: 242, h: 170, ix: 10, iy: 14, iw: 222, ih: 143 },
  { src: imgCode, alt: 'Tela com código-fonte', x: 14, y: 335, w: 210, h: 147, ix: 8, iy: 11, iw: 194, ih: 125 },
];

const unitStyle = (vars) =>
  Object.fromEntries(Object.entries(vars).map(([k, v]) => [`--${k}`, v]));

export default function HeroVisual({ className = '' }) {
  return (
    <div className={`${styles.visual} ${className}`}>
      <div className={styles.stage}>
        <div className={styles.blue} />
        {frames.map(({ src, alt, ...pos }) => (
          <figure key={src} className={styles.frame} style={unitStyle(pos)}>
            <img src={src} alt={alt} className={styles.photo} />
          </figure>
        ))}
        <div className={styles.selection} aria-hidden="true">
          <span className={styles.handle} data-pos="tl" />
          <span className={styles.handle} data-pos="tr" />
          <span className={styles.handle} data-pos="bl" />
          <span className={styles.handle} data-pos="br" />
        </div>
        <img src={cursor} alt="" className={styles.cursor} />
      </div>
    </div>
  );
}

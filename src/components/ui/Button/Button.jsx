import styles from './Button.module.css';

/**
 * Botão do Style Guide.
 * variant: "outline" (borda turquesa, preenche no hover) | "ghost" (texto, fundo cinza no hover)
 * Renderiza <a> quando recebe `href`.
 */
export default function Button({ variant = 'outline', href, className = '', children, ...rest }) {
  const cls = [styles.button, styles[variant], className].filter(Boolean).join(' ');
  if (href) {
    return (
      <a href={href} className={cls} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <button type="button" className={cls} {...rest}>
      {children}
    </button>
  );
}

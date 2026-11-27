/**
 * Ícones de interface do Style Guide, em SVG (herdam a cor via currentColor).
 */
const paths = {
  mail: (
    <g fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round">
      <rect x="2.75" y="4.75" width="18.5" height="14.5" rx="1.5" />
      <path d="m3.5 6 8.5 6.25L20.5 6" strokeLinecap="round" />
    </g>
  ),
  linkedin: (
    <g>
      <rect x="3" y="3" width="18" height="18" rx="2" fill="currentColor" />
      <g fill="var(--c-mint-cream)">
        <circle cx="7.9" cy="7.7" r="1.45" />
        <rect x="6.65" y="10.05" width="2.5" height="7.45" />
        <path d="M11.05 10.05h2.4v1.05c.38-.68 1.28-1.25 2.5-1.25 2.12 0 2.9 1.28 2.9 3.4v4.25h-2.5v-3.8c0-.95-.2-1.75-1.2-1.75-1.02 0-1.6.72-1.6 1.75v3.8h-2.5z" />
      </g>
    </g>
  ),
  menu: (
    <g fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <path d="M3 6.5h18M3 12h18M3 17.5h18" />
    </g>
  ),
  close: (
    <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M4 4l16 16M20 4L4 20" />
    </g>
  ),
  check: (
    <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  ),
};

export default function Icon({ name, size = 24, className, title }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      className={className}
      aria-hidden={title ? undefined : true}
      role={title ? 'img' : undefined}
      focusable="false"
    >
      {title && <title>{title}</title>}
      {paths[name]}
    </svg>
  );
}

import markDark from '../assets/logo/veyralogo-mark.svg';
import markLight from '../assets/logo/veyralogo-mark-light.svg';
import styles from './Logo.module.css';

export function FigureMark({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="96 0 136 180"
      aria-hidden="true"
      focusable="false"
    >
      <g fill="currentColor">
        <path d="M96.5273 105.941V47.9326H115.864V84.6713H151.635V55.4737H170.972V84.6713H212.544V47.9326H231.88V105.941H96.5273Z" />
        <path d="M171.02 105.274H151.547L98.6758 161.625V178.322H115.863L160.981 129.276L212.544 178.322H229.732V161.861L171.02 105.274Z" />
        <path d="M184.618 23.6331C184.618 36.6853 174.037 47.2662 160.985 47.2662C147.932 47.2662 137.352 36.6853 137.352 23.6331C137.352 10.5809 147.932 0 160.985 0C174.037 0 184.618 10.5809 184.618 23.6331Z" />
      </g>
    </svg>
  );
}

export default function Logo({
  size = '1em',
  tone = 'dark',
  className = '',
}) {
  return (
    <span
      className={`${styles.logo} ${className}`}
      style={{ fontSize: size }}
    >
      <img
        src={tone === 'light' ? markLight : markDark}
        alt="VÉYRA"
        width="418"
        height="182"
        decoding="async"
      />
    </span>
  );
}

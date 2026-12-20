import styles from './SectionTitle.module.css';

/**
 * Big display heading. `parts` is an array of words/phrases;
 * the part at `accent` (index) is rendered in VÉYRA cyan.
 */
export default function SectionTitle({ parts, accent = parts.length - 1, align = 'left', as: Tag = 'h2', id, className = '' }) {
  return (
    <Tag id={id} className={`${styles.title} ${styles[align]} ${className}`}>
      {parts.map((part, i) => (
        <span key={part} className={i === accent ? styles.accent : undefined}>
          {part}
          {i < parts.length - 1 ? ' ' : ''}
        </span>
      ))}
    </Tag>
  );
}

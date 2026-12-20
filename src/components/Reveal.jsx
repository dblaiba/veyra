import { useRef } from 'react';
import useReveal from '../hooks/useReveal.js';
import styles from './Reveal.module.css';

/** Fades and lifts its children in when they scroll into view. */
export default function Reveal({ as: Tag = 'div', delay = 0, className = '', children, style, ...rest }) {
  const ref = useRef(null);
  const shown = useReveal(ref);

  return (
    <Tag
      ref={ref}
      className={`${styles.reveal} ${shown ? styles.in : ''} ${className}`}
      style={{ '--delay': `${delay}ms`, ...style }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

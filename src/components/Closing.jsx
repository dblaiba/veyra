import Container from './Container.jsx';
import Logo from './Logo.jsx';
import Reveal from './Reveal.jsx';
import { closing } from '../data/content.js';
import styles from './Closing.module.css';

export default function Closing() {
  return (
    <section className={styles.section} aria-label="Closing">
      <Container>
        <Reveal className={styles.mark}>
          <Logo size="clamp(130px, 26vw, 500px)" />
        </Reveal>

        <div className={styles.row}>
          <Reveal as="p" className={styles.line}>
            {closing.line[0]}
            <br />
            {closing.line[1]}
          </Reveal>
          <Reveal as="p" delay={120} className={styles.text}>
            {closing.text}
          </Reveal>
        </div>

        <div className={styles.bar}>
          <Logo size="34px" />
          <span>{closing.caption}</span>
        </div>
      </Container>
    </section>
  );
}

import Container from './Container.jsx';
import SectionTitle from './SectionTitle.jsx';
import ImageSlot from './ImageSlot.jsx';
import Reveal from './Reveal.jsx';
import { accessories as a } from '../data/content.js';
import styles from './Accessories.module.css';

export default function Accessories() {
  return (
    <section className={styles.section} aria-labelledby="accessories-title">
      <Container>
        <Reveal className={styles.head}>
          <SectionTitle id="accessories-title" parts={a.title} accent={1} align="center" />
          <p className={styles.subtitle}>{a.subtitle}</p>
        </Reveal>

        <div className={styles.row}>
          <Reveal className={styles.text}>
            <span className={styles.kicker}>{a.kicker}</span>
            <h3>{a.name}</h3>
            {a.text.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Reveal>

          <Reveal delay={140} className={styles.images}>
            <ImageSlot name="shaker-1" alt="VÉYRA Performance Shaker, front" ratio="4 / 5" tone="dark" />
            <ImageSlot name="shaker-2" alt="VÉYRA Performance Shaker with measurement markings" ratio="4 / 5" tone="dark" />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

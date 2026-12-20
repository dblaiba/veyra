import Container from './Container.jsx';
import SectionTitle from './SectionTitle.jsx';
import ImageSlot from './ImageSlot.jsx';
import Reveal from './Reveal.jsx';
import { packaging as p } from '../data/content.js';
import styles from './Packaging.module.css';

export default function Packaging() {
  return (
    <section id="packaging" className={styles.section} aria-labelledby="packaging-title">
      <Container>
        <div className={styles.top}>
          <Reveal>
            <ImageSlot name="packaging-box" alt="VÉYRA mailer box with the full kit" ratio="5 / 4" tone="dark" />
          </Reveal>

          <Reveal delay={140} className={styles.copy}>
            <SectionTitle id="packaging-title" parts={p.title} accent={1} />
            <h3>{p.subtitle}</h3>
            <p>{p.body}</p>

            <div className={styles.includes}>
              <h4>{p.includesLabel}</h4>
              <ul>
                {p.includes.map((row) => (
                  <li key={row.item}>
                    <span>{row.qty} ×</span>
                    {row.item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <div className={styles.card}>
          <Reveal>
            <ImageSlot name="packaging-card" alt="VÉYRA instruction card" ratio="4 / 3" />
          </Reveal>
          <Reveal delay={140}>
            <p>{p.cardText}</p>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

import Container from './Container.jsx';
import SectionTitle from './SectionTitle.jsx';
import ImageSlot from './ImageSlot.jsx';
import Reveal from './Reveal.jsx';
import { brandIdea } from '../data/content.js';
import styles from './BrandIdea.module.css';

export default function BrandIdea() {
  return (
    <section id="brand" className={styles.section} aria-labelledby="brand-title">
      <Container>
        <div className={styles.head}>
          <Reveal>
            <SectionTitle id="brand-title" parts={brandIdea.title} accent={1} />
          </Reveal>
          <Reveal delay={120} className={styles.copy}>
            <h3 className={styles.subtitle}>{brandIdea.subtitle}</h3>
            <p>{brandIdea.body}</p>
          </Reveal>
        </div>

        <div className={styles.grid}>
          <Reveal>
            <ImageSlot name="brand-idea-1" alt="VÉYRA kit laid out on a dark surface" ratio="4 / 3" />
          </Reveal>
          <Reveal delay={120}>
            <ImageSlot name="brand-idea-2" alt="Open VÉYRA mailer box showing the full product range" ratio="4 / 3" />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

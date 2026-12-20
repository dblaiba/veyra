import Container from './Container.jsx';
import SectionTitle from './SectionTitle.jsx';
import ImageSlot from './ImageSlot.jsx';
import Reveal from './Reveal.jsx';
import { brandInAction as b } from '../data/content.js';
import styles from './BrandInAction.module.css';

// Each tile: file name, alt text, grid placement class
const tiles = [
  { name: 'action-1', alt: 'HYDRO electrolyte sachet close-up', cls: 'wide', ratio: '16 / 9' },
  { name: 'action-2', alt: 'IGNITE tub', cls: 'half', ratio: '4 / 5' },
  { name: 'action-3', alt: 'Hand holding the IGNITE tub', cls: 'half', ratio: '4 / 5' },
  { name: 'action-4', alt: 'VÉYRA card', cls: 'half', ratio: '4 / 5' },
  { name: 'action-5', alt: 'IGNITE tub in low light', cls: 'half', ratio: '4 / 5' },
];

export default function BrandInAction() {
  return (
    <section id="experience" className={styles.section} aria-labelledby="action-title">
      <Container>
        <div className={styles.head}>
          <Reveal>
            <SectionTitle id="action-title" parts={b.title} accent={1} />
            <p className={styles.subtitle}>{b.subtitle}</p>
          </Reveal>
          <Reveal delay={120}>
            <p className={styles.body}>{b.body}</p>
          </Reveal>
        </div>

        <div className={styles.grid}>
          {tiles.map((t, i) => (
            <Reveal key={t.name} delay={(i % 2) * 120} className={styles[t.cls]}>
              <ImageSlot name={t.name} alt={t.alt} ratio={t.ratio} tone="dark" />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

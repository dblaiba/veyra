
import Container from './Container.jsx';
import SectionTitle from './SectionTitle.jsx';
import ImageSlot from './ImageSlot.jsx';
import Reveal from './Reveal.jsx';
import { creativeDirection as cd } from '../data/content.js';
import styles from './CreativeDirection.module.css';

export default function CreativeDirection() {
  return (
    <section
      className={styles.section}
      aria-labelledby="direction-title"
    >
      <Container>
        <Reveal>
          <SectionTitle
            id="direction-title"
            parts={cd.title}
            accent={1}
          />
        </Reveal>

        {/* CREATIVE INTRODUCTION */}

        <div className={styles.intro}>
          <Reveal className={styles.introLeft}>
            <span className={styles.eyebrow}>
              THE DESIGN APPROACH
            </span>

            <h3 className={styles.subtitle}>
              {cd.subtitle}
            </h3>
          </Reveal>

          <Reveal className={styles.introRight} delay={120}>
            <span className={styles.challengeLabel}>
              THE CHALLENGE
            </span>

            <p className={styles.challenge}>
              {cd.challenge}
            </p>

            <p className={styles.description}>
              {cd.lead}
            </p>
          </Reveal>
        </div>

        {/* DESIGN PRIORITIES */}

        <div className={styles.pillarsSection}>
          <Reveal>
            <span className={styles.pillarsHeading}>
              THREE DESIGN PRIORITIES
            </span>
          </Reveal>

          <ol className={styles.pillars}>
            {cd.pillars.map((p, i) => (
              <Reveal
                as="li"
                key={p.no}
                delay={i * 100}
                className={styles.pillar}
              >
                <span className={styles.no}>
                  {p.no}
                </span>

                <h4>{p.name}</h4>

                <p>{p.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>

        {/* BRAND VISUALS */}

        <div className={styles.gallery}>
          <Reveal className={styles.galleryItem}>
            <ImageSlot
              name="direction-box"
              alt="VÉYRA performance kit packaging"
              ratio="3 / 2"
            />
          </Reveal>

          <Reveal
            className={styles.galleryItem}
            delay={120}
          >
            <ImageSlot
              name="direction-products"
              alt="VÉYRA IGNITE, HYDRO and Performance Shaker"
              ratio="3 / 2"
            />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

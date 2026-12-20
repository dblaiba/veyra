
import Container from './Container.jsx';
import SectionTitle from './SectionTitle.jsx';
import Reveal from './Reveal.jsx';
import { visualIdentity as vi } from '../data/content.js';
import styles from './VisualIdentity.module.css';

export default function VisualIdentity() {
  return (
    <section
      className={styles.section}
      aria-labelledby="identity-title"
    >
      <Container>
        {/* SECTION INTRODUCTION */}

        <div className={styles.head}>
          <Reveal>
            <SectionTitle
              id="identity-title"
              parts={vi.title}
              accent={1}
            />
          </Reveal>

          <Reveal delay={120} className={styles.copy}>
            <h3>{vi.subtitle}</h3>
            <p>{vi.body}</p>
          </Reveal>
        </div>

        {/* VISUAL SYSTEM */}

        <div className={styles.system}>
          {/* COLOUR PALETTE */}

          <Reveal className={styles.paletteSection}>
            <div className={styles.blockHead}>
              <div>
                <span className={styles.index}>01</span>
                <h4>Colour palette</h4>
              </div>

              <span className={styles.category}>
                BRAND COLOURS
              </span>
            </div>

            <ul className={styles.palette}>
              {vi.palette.map((c) => (
                <li
                  key={c.name}
                  className={`${styles.swatch} ${styles[c.tone] || ''}`}
                  style={{ '--swatch': c.hex }}
                >
                  <div className={styles.swatchInfo}>
                    <span className={styles.chipName}>
                      {c.name}
                    </span>

                    <span className={styles.chipHex}>
                      {c.hex}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* TYPOGRAPHY */}

          <Reveal delay={140} className={styles.typeSection}>
            <div className={styles.blockHead}>
              <div>
                <span className={styles.index}>02</span>
                <h4>Typography</h4>
              </div>

              <span className={styles.category}>
                TYPE SYSTEM
              </span>
            </div>

            <ul className={styles.type}>
              {vi.type.map((t) => (
                <li key={t.name} className={styles.typeItem}>
                  <span className={styles.no}>
                    {t.no}
                  </span>

                  <div className={styles.specimen}>
                    <strong
                      style={{ fontFamily: t.family }}
                    >
                      {t.name}
                    </strong>

                    <small>{t.text}</small>
                  </div>

                  <span className={styles.role}>
                    {t.role}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

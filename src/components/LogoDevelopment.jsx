
import Container from './Container.jsx';
import SectionTitle from './SectionTitle.jsx';
import ImageSlot from './ImageSlot.jsx';
import Logo from './Logo.jsx';
import Reveal from './Reveal.jsx';
import { logoDev } from '../data/content.js';
import styles from './LogoDevelopment.module.css';

const sketches = [
  {
    name: 'logo-sketch-1',
    alt: 'Hand-drawn VÉYRA logo and lettering explorations',
    label: 'Initial exploration',
    number: '01',
  },
  {
    name: 'logo-sketch-2',
    alt: 'Digital development of the VÉYRA symbol and wordmark',
    label: 'Symbol & wordmark development',
    number: '02',
  },
  {
    name: 'logo-sketch-3',
    alt: 'Final VÉYRA identity applied to sports nutrition packaging',
    label: 'Identity in application',
    number: '03',
  },
];

export default function LogoDevelopment() {
  return (
    <section
      id="process"
      className={styles.section}
      aria-labelledby="logo-title"
    >
      <Container>
        <Reveal>
          <SectionTitle
            id="logo-title"
            parts={logoDev.title}
            accent={0}
            align="center"
          />
        </Reveal>

        {/* LOGO PRESENTATION */}

        <div className={styles.feature}>
          <Reveal className={styles.stage}>
            <span className={styles.stageLabel}>
              VÉYRA / PRIMARY LOGO
            </span>

            <div className={styles.logo}>
              <Logo
                size="clamp(100px, 13vw, 250px)"
                tone="light"
              />
            </div>

            <span className={styles.stageFooter}>
              BRAND IDENTITY / 2026
            </span>
          </Reveal>

          <Reveal
            delay={120}
            className={styles.copy}
          >
            <span className={styles.copyLabel}>
              THE IDEA BEHIND THE MARK
            </span>

            <div className={styles.copyBody}>
              {logoDev.body.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </Reveal>
        </div>

        {/* LOGO DEVELOPMENT PROCESS */}

        <div className={styles.process}>
          <Reveal className={styles.processHeading}>
            <h3>From sketch to brand application.</h3>
            <span>LOGO DEVELOPMENT</span>
          </Reveal>

          <div className={styles.sketches}>
            {sketches.map((s, i) => (
              <Reveal
                key={s.name}
                delay={i * 100}
                className={styles.sketch}
              >
                <ImageSlot
                  name={s.name}
                  alt={s.alt}
                  ratio="4 / 3"
                />

                <div className={styles.sketchInfo}>
                  <span>{s.number}</span>
                  <p>{s.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

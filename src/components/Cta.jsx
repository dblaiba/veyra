import Container from './Container.jsx';
import SectionTitle from './SectionTitle.jsx';
import Reveal from './Reveal.jsx';
import { cta, CONTACT_EMAIL } from '../data/content.js';
import styles from './Cta.module.css';

const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinejoin: 'round',
  strokeLinecap: 'round',
};

const icons = {
  diamond: (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <path d="M16 3l11 13-11 13L5 16z" {...stroke} />
      <path d="M16 3v26" {...stroke} />
    </svg>
  ),
  box: (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <path d="M16 3l11 5.5v15L16 29 5 23.5v-15z" {...stroke} />
      <path d="M5 8.5L16 14l11-5.5M16 14v15" {...stroke} />
    </svg>
  ),
  image: (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <rect x="4" y="6" width="24" height="20" rx="2" {...stroke} />
      <circle cx="11" cy="13" r="2.2" {...stroke} />
      <path d="M4 23l7-6 5 4 5-5 7 6" {...stroke} />
    </svg>
  ),
  screen: (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <rect x="3" y="5" width="26" height="17" rx="2" {...stroke} />
      <path d="M12 28h8M16 22v6" {...stroke} />
    </svg>
  ),
};

export default function Cta() {
  const subject = encodeURIComponent('Project Inquiry');
  const encodedEmail = encodeURIComponent(CONTACT_EMAIL);
  const mailtoUrl = `mailto:${CONTACT_EMAIL}?subject=${subject}`;

  const isIOS =
    typeof navigator !== 'undefined' &&
    (/iPad|iPhone|iPod/.test(navigator.userAgent) ||
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1));

  const isAndroid =
    typeof navigator !== 'undefined' &&
    /Android/i.test(navigator.userAgent);

  const gmailHost = ['mail', 'google', 'com'].join('.');
  let emailHref = `https://${gmailHost}/mail/?view=cm&fs=1&to=${encodedEmail}&su=${subject}`;
  let openInNewTab = true;

  if (isIOS) {
    emailHref = `googlegmail:///co?to=${encodedEmail}&subject=${subject}`;
    openInNewTab = false;
  } else if (isAndroid) {
    emailHref = `intent://compose?to=${encodedEmail}&subject=${subject}#Intent;scheme=mailto;package=com.google.android.gm;S.browser_fallback_url=${encodeURIComponent(mailtoUrl)};end`;
    openInNewTab = false;
  }

  const handleEmailClick = (e) => {
    if (isIOS) {
      e.preventDefault();
      window.location.href = `googlegmail:///co?to=${encodedEmail}&subject=${subject}`;
      setTimeout(() => {
        if (!document.hidden) {
          window.location.href = mailtoUrl;
        }
      }, 600);
    }
  };

  return (
    <section className={styles.section} aria-labelledby="cta-title">
      <Container>
        <Reveal>
          <SectionTitle id="cta-title" parts={cta.title} accent={2} />
        </Reveal>

        <div className={styles.what}>
          <Reveal>
            <h3 className={styles.label}>What I do</h3>
          </Reveal>

          <ul className={styles.cards}>
            {cta.whatIDo.map((w, i) => (
              <Reveal
                as="li"
                key={w.no}
                delay={i * 90}
                className={styles.card}
              >
                <div className={styles.icon}>{icons[w.icon]}</div>
                <span className={styles.no}>{w.no}</span>
                <span className={styles.name}>{w.label}</span>
              </Reveal>
            ))}
          </ul>
        </div>

        <Reveal className={styles.contact}>
          <div>
            <SectionTitle
              parts={cta.projectTitle}
              accent={1}
              as="h3"
              className={styles.contactTitle}
            />
            <p>{cta.projectText}</p>
          </div>

          <div className={styles.actions}>
            <a
              className={styles.email}
              href={emailHref}
              onClick={handleEmailClick}
              {...(openInNewTab
                ? { target: '_blank', rel: 'noopener noreferrer' }
                : {})}
            >
              {CONTACT_EMAIL}
              <span aria-hidden="true">↗</span>
            </a>

            <ul className={styles.socials}>
              {cta.socials.map((s) => (
                <li key={s.label}>
                  <span>{s.label}</span>
                  <small>{s.note}</small>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}


import Container from './Container.jsx';
import { footer } from '../data/content.js';
import styles from './Footer.module.css';
import dblLogo from '../assets/logo/dbllogo.svg';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <Container className={styles.inner}>
        <div className={styles.signature}>
          <img src={dblLogo} alt="Design by Laiba" />
          <span>DESIGNED BY LAIBA</span>
        </div>

        <span className={styles.thanks}>
          {footer.right}
        </span>

        <span className={styles.copyright}>
          © 2026 LAIBA. ALL RIGHTS RESERVED.
        </span>
      </Container>
    </footer>
  );
}

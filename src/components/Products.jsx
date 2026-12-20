import Container from './Container.jsx';
import SectionTitle from './SectionTitle.jsx';
import ImageSlot from './ImageSlot.jsx';
import Reveal from './Reveal.jsx';
import { products } from '../data/content.js';
import styles from './Products.module.css';

export default function Products() {
  return (
    <section id="products" className={styles.section} aria-labelledby="products-title">
      <Container>
        <Reveal className={styles.head}>
          <SectionTitle id="products-title" parts={products.title} accent={1} align="center" />
          <p className={styles.subtitle}>{products.subtitle}</p>
        </Reveal>

        <div className={styles.list}>
          {products.items.map((item, i) => (
            <article key={item.kicker} className={`${styles.row} ${i % 2 ? styles.flip : ''}`}>
              <Reveal className={styles.text}>
                <span className={styles.kicker}>{item.kicker}</span>
                <h3>{item.name}</h3>
                <p>{item.text}</p>
              </Reveal>

              <Reveal delay={140} className={styles.images}>
                {item.images.map((img) => (
                  <ImageSlot key={img.name} name={img.name} alt={img.alt} ratio={img.ratio} tone="dark" />
                ))}
              </Reveal>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

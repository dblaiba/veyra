import styles from './ImageSlot.module.css';

// Every image in src/assets/images is picked up automatically.
// Reference one by its file name without the extension, e.g. name="hero" -> hero.jpg / hero.webp.
const modules = import.meta.glob('../assets/images/*.{jpg,jpeg,png,webp,avif,svg}', {
  eager: true,
  import: 'default',
});

const library = Object.fromEntries(
  Object.entries(modules).map(([path, url]) => [path.split('/').pop().replace(/\.[^.]+$/, ''), url])
);

/**
 * Renders a project image, or a labelled placeholder until the file exists.
 *  - name:  file name (no extension) inside src/assets/images
 *  - ratio: CSS aspect-ratio, e.g. "16 / 9"
 *  - fill:  stretch to the height of the parent instead of using a ratio
 *  - tone:  "light" | "dark" placeholder style
 */
export default function ImageSlot({ name, alt = '', ratio = '4 / 3', fill = false, tone = 'light', className = '' }) {
  const src = library[name];
  const frameStyle = fill ? { height: '100%' } : { aspectRatio: ratio };

  return (
    <div className={`${styles.frame} ${styles[tone]} ${className}`} style={frameStyle}>
      {src ? (
        <img className={styles.img} src={src} alt={alt} loading="lazy" decoding="async" />
      ) : (
        <div className={styles.placeholder} role="img" aria-label={alt || `Placeholder for ${name}`}>
          <span className={styles.plus} aria-hidden="true" />
          <span>Add image</span>
          <b>{name}.jpg</b>
        </div>
      )}
    </div>
  );
}

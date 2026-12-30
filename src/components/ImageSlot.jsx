
import styles from './ImageSlot.module.css';

const modules = import.meta.glob('../assets/images/*.{webp,avif,svg,png}', {
  eager: true,
  import: 'default',
});

const library = Object.fromEntries(
  Object.entries(modules).map(([path, url]) => [
    path.split('/').pop().replace(/\.[^.]+$/, ''),
    url,
  ])
);

export default function ImageSlot({
  name,
  alt = '',
  ratio = '4 / 3',
  fill = false,
  tone = 'light',
  className = '',
  sizes = '(max-width: 768px) 100vw, (max-width: 1440px) 82vw, 1200px',
  priority = false,
  width,
  height,
}) {
  const src = library[name];
  const frameStyle = fill ? { height: '100%' } : { aspectRatio: ratio };

  const srcSet = [640, 960, 1400]
    .map((size) =>
      library[`${name}-${size}`]
        ? `${library[`${name}-${size}`]} ${size}w`
        : null
    )
    .filter(Boolean)
    .join(', ');

  return (
    <div
      className={`${styles.frame} ${styles[tone]} ${className}`}
      style={frameStyle}
    >
      {src ? (
        <img
          className={styles.img}
          src={src}
          srcSet={srcSet || undefined}
          sizes={srcSet ? sizes : undefined}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          decoding="async"
          width={width}
          height={height}
        />
      ) : (
        <div
          className={styles.placeholder}
          role="img"
          aria-label={alt || `Placeholder for ${name}`}
        >
          <span className={styles.plus} aria-hidden="true" />
          <span>Add image</span>
          <b>{name}.webp</b>
        </div>
      )}
    </div>
  );
}

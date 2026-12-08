import { useState } from 'react';
import Image from 'next/image';
import styles from './SlideImage.module.scss';

export function SlideImage({
  src,
  alt,
  width,
  height,
  className,
  onLoad,
  isGroupLoaded,
}) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        aspectRatio: '1880 / 1200',
        overflow: 'hidden',
      }}
      className={styles.slide_image}
    >
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        className={className}
        onLoad={() => {
          setLoaded(true);
          onLoad?.();
        }}
        style={{
          // opacity: loaded ? 1 : 0,
          opacity: isGroupLoaded ? 1 : loaded ? 1 : 0,
          transition: 'opacity 0.3s ease-in-out',
        }}
      />
    </div>
  );
}

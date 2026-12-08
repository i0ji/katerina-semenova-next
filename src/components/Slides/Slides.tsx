'use client';

import { useState, useEffect } from 'react';
import { useKeenSlider } from 'keen-slider/react';
import { useInView } from 'react-intersection-observer';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';
import 'keen-slider/keen-slider.min.css';

import styles from './Slides.module.scss';
import {
  NextButton,
  PrevButton,
  SlideImage,
} from 'components/index';
import Tooltip from '../Tooltip/Tooltip';

export default function Slides(props) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [loadedCount, setLoadedCount] = useState(0);
  const [allLoaded, setAllLoaded] = useState(false);
  const [hover, setHover] = useState<number | null>(null);

  const { ref: inViewRef, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [sliderRef, slider] = useKeenSlider({
    loop: true,
    slideChanged(s) {
      setCurrentSlide(s.track.details.rel);
    },
  });

  useEffect(() => {
    if (
      loadedCount === props.slides.length &&
      props.slides.length > 0
    ) {
      setAllLoaded(true);
    }
  }, [loadedCount, props.slides]);

  if (!inView) {
    return (
      <div
        ref={inViewRef}
        style={{ height: 400, background: '#f0f0f0' }}
      />
    );
  }

  return (
    <section
      ref={inViewRef}
      className={styles.slides}
      style={{
        opacity: allLoaded ? 1 : 0,
        transition: 'opacity 0.6s ease-in-out',
      }}
    >
      <div className={styles.slide__wrapper}>
        {!allLoaded && (
          <div
            style={{
              position: 'relative',
              height: 400,
              width: '100%',
            }}
          >
            <Skeleton height="100%" width="100%" />
          </div>
        )}
        {/* <div
          ref={sliderRef}
          className="keen-slider"
          style={{
            visibility: allLoaded ? 'visible' : 'hidden',
          }}
        > */}
        <div
          ref={sliderRef}
          className="keen-slider"
          style={{
            opacity: allLoaded ? 1 : 0,
            position: allLoaded ? 'relative' : 'absolute',
            pointerEvents: allLoaded ? 'auto' : 'none',
          }}
        >
          {props.slides.map((slide) => (
            <div
              key={slide.id}
              className={`keen-slider__slide ${styles.slide}`}
            >
              <SlideImage
                src={slide.img}
                alt={props.description}
                width={1900}
                height={900}
                className={styles.slide__image}
                onLoad={() => setLoadedCount((prev) => prev + 1)}
                isGroupLoaded={allLoaded}
              />
            </div>
          ))}
        </div>

        {allLoaded && (
          <>
            <div className={styles.controls}>
              <PrevButton
                onClick={() => slider?.current?.prev()}
              />
              <NextButton
                onClick={() => slider?.current?.next()}
              />
            </div>

            <div className={styles.dots}>
              {props.slides.map((_, idx) => (
                <div
                  key={idx}
                  className={styles.dots_wrapper}
                  onMouseEnter={() => setHover(idx)}
                  onMouseLeave={() => setHover(null)}
                >
                  <button
                    onClick={() =>
                      slider?.current?.moveToIdx(idx)
                    }
                    className={`${styles.dot} ${
                      currentSlide === idx ? styles.active : ''
                    }`}
                  />
                  {hover === idx && (
                    <Tooltip
                      description={`К слайду ${idx + 1}`}
                    />
                  )}
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      <p>{props.description}</p>
    </section>
  );
}

import type { CSSProperties } from 'react';

import styles from './MoonReflection.module.scss';

function variation(seed: number) {
  const value = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return value - Math.floor(value);
}

const reflections = Array.from({ length: 170 }, (_, i) => {
  const depth = variation(i + 1);
  const spread = 12 + 235 * depth ** 1.4;
  const offset = (variation(i + 211) - .5) * spread;
  const x = 200 + offset + Math.sin(depth * 13) * depth * 8;
  const y = 3 + depth ** 1.8 * 260;
  const width = (2 + variation(i + 421) * 14) * (.5 + depth * 1.4);
  const height = .45 + depth * 1.5 + variation(i + 631) * .65;
  const brightness = (.16 + variation(i + 841) * .4)
    * (1 - depth * .6) * (1 - Math.abs(offset) / spread);
  return {
    shape: `M${x} ${y}`
      + `q${width * .3} ${-height} ${width * .6} ${-height * .35}`
      + `l${width * .4} ${height * .4}`
      + `q${-width * .35} ${height * .85} ${-width * .7} ${height * .6}Z`,
    style: {
      '--glint-opacity': brightness,
      '--glint-duration': `${3.2 + variation(i + 1051) * 5}s`,
      '--glint-delay': `${-variation(i + 1261) * 12}s`,
    } as CSSProperties,
  };
});

const MoonReflection = () => <svg
  className={styles.oceanMoonReflection}
  viewBox='0 0 400 270'
  preserveAspectRatio='none'
  fill='none'
>
  {reflections.map((reflection, i) => <path
    key={i}
    className={styles.moonGlint}
    d={reflection.shape}
    style={reflection.style}
  />)}
</svg>;

export default MoonReflection;

import styles from './NightSky.module.scss';

const starPhases = ['', styles.starPhase1, styles.starPhase2];

const NightSky = () => <>
  <svg className={styles.oceanStars} preserveAspectRatio='none'viewBox='0 0 1200 600' >
    {Array.from({ length: 64 }, (_, i) => <circle
      className={`${styles.oceanStar} ${starPhases[i % 3]}`}
      cx={14 + ((i * 197 + (i % 5) * 31) % 1170)}
      cy={18 + ((i * 83 + (i % 7) * 19) % 540)}
      key={i}
      r={i % 9 === 0 ? 1.8 : i % 3 === 0 ? 1.1 : .65}
    />)}
  </svg>
  <div className={styles.oceanMoon}>
    <svg fill='none'viewBox='0 0 160 160' >
      <defs>
        <radialGradient cx='.35' cy='.3' id='ocean-moon-surface' r='.75'>
          <stop stopColor='#fff9e4'/>
          <stop offset='.65' stopColor='#dfE5db'/>
          <stop offset='1' stopColor='#94aab6'/>
        </radialGradient>
        <radialGradient id='ocean-moon-crater'>
          <stop stopColor='#8c9ea5' stopOpacity='.27'/>
          <stop offset='.7' stopColor='#a5b1ae' stopOpacity='.12'/>
          <stop offset='1' stopColor='#f3f0d7' stopOpacity='.08'/>
        </radialGradient>
        <clipPath id='ocean-moon-disc'>
          <circle cx='80' cy='80' r='76'/>
        </clipPath>
      </defs>
      <circle cx='80' cy='80' fill='url(#ocean-moon-surface)'r='76' />
      <g clipPath='url(#ocean-moon-disc)' fill='url(#ocean-moon-crater)'>
        <ellipse cx='52' cy='53' rx='25' ry='19'/>
        <ellipse cx='93' cy='40' rx='20' ry='24'/>
        <ellipse cx='113' cy='77' rx='29' ry='25'/>
        <ellipse cx='67' cy='97' rx='23' ry='16'/>
        <circle cx='99' cy='119' r='16'/>
        <circle cx='35' cy='91' r='12'/>
        <circle cx='60' cy='127' r='10'/>
        <circle cx='123' cy='108' r='7'/>
      </g>
      <circle cx='80' cy='80' r='75.5' stroke='#fff9e1' strokeOpacity='.35'/>
    </svg>
  </div>
</>;

export default NightSky;

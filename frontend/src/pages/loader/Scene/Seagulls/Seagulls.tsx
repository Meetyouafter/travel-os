import styles from './Seagulls.module.scss';

const birdClasses = ['', styles.flyingGull1, styles.flyingGull2];

const Seagulls = () => <div aria-hidden='true'className={styles.seagullFlock} >
  {[0, 1, 2].map(bird => <div className={`${styles.flyingGull} ${birdClasses[bird]}`}key={bird} >
    <svg fill='none'viewBox='0 0 100 64' >
      <path
        className={styles.gullFarWing}
        d='M53 34Q48 20 68 6L64 17 58 29 60 35Z'
        fill='var(--gull-far-wing)'
      />
      <path d='m61 32 19 5-10 2 6 5-20-5Z' fill='var(--gull-wing-tip)'/>
      <path d='M37 33q-1-8 6-8 5 0 8 6 13-1 19 7-14 3-24-1l-9-1Z' fill='var(--gull-body)'/>
      <path d='m38 29-8 4 9 1Z' fill='var(--gull-beak)'/>
      <circle cx='40' cy='29' fill='var(--gull-wing-tip)'r='1.1' />
      <g className={styles.gullNearWing}>
        <path d='M48 34Q60 18 90 14L83 21 70 26 58 37Z' fill='var(--gull-wing)'/>
        <path d='M74 18q8-3 16-4l-7 7-13 5 8-7-7 3Z' fill='var(--gull-wing-tip)'/>
        <path d='m54 32 17-9' opacity='.55'stroke='var(--gull-body)' strokeWidth='1' />
      </g>
    </svg>
  </div>)}
</div>;

export default Seagulls;

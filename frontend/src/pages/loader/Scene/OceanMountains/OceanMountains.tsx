import styles from './OceanMountains.module.scss';
const OceanMountains = () => <svg
  className={styles.oceanMountains}
  viewBox='0 0 1300 360'
  preserveAspectRatio='none'
  aria-hidden='true'
>
  <defs>
    <linearGradient id='ocean-mountain-distance' x2='0' y2='1'>
      <stop stopColor='#a7b5a8'/>
      <stop offset='1' stopColor='#c7c9ae'/>
    </linearGradient>
    <linearGradient id='ocean-mountain-face' x2='.8' y2='1'>
      <stop stopColor='#a3ac8e'/>
      <stop offset='.5' stopColor='#819b8e'/>
      <stop offset='1' stopColor='#6d9285'/>
    </linearGradient>
    <linearGradient id='ocean-mountain-shadow' x2='1' y2='1'>
      <stop stopColor='#567a73'/>
      <stop offset='1' stopColor='#73998b'/>
    </linearGradient>
    <linearGradient id='ocean-mountain-mist' x2='0' y2='1'>
      <stop stopColor='#e9e3c9' stopOpacity='0'/>
      <stop offset='1' stopColor='#d9d9ba' stopOpacity='.65'/>
    </linearGradient>
    <clipPath id='ocean-mountain-coast'>
      <path
        d='M0 245 95 192l52 24 99-117 51 41 80-87 61 66 64-43 76 72 92-105 50 46 79-75
          63 68 60-38 87 129 63-42 38 84 50 31 32 51 40 24 36 31 32 8H0Z'
      />
      <path
        d='M0 271 91 225l73 23 125-90 64 37 92-94 70 60 79-40 98 96 89-58 105 85 61-21
          101 68Q1105 312 1140 337L1198 360H0Z'
      />
    </clipPath>
  </defs>
  <g clipPath='url(#ocean-mountain-coast)'>
    {/* Pale, distant peaks sit above the nearer, darker foothills. */}
    <path
      d='M0 245 95 192l52 24 99-117 51 41 80-87 61 66 64-43 76 72 92-105 50 46 79-75
        63 68 60-38 87 129 63-42 38 84 50 31 32 51 40 24 36 31 32 8H0Z'
      fill='url(#ocean-mountain-distance)'
    />
    <path
      d='m246 99 51 41 80-87-50 99-43 24Zm424-56 50 46 79-75-45 100-42 20Zm192 9 87 129-64-58-43 8Z'
      fill='#8faaa0'
      opacity='.55'
    />
    <path
      d='M0 271 91 225l73 23 125-90 64 37 92-94 70 60 79-40 98 96 89-58 105 85 61-21
        101 68Q1105 312 1140 337L1198 360H0Z'
      fill='url(#ocean-mountain-face)'
    />
    {/* Facets follow the ridgelines: warm right faces, cool left gullies. */}
    <path
      d='m289 158-24 76-61 47 49-18 25-8 39-41 36-19Zm156-57-17 99-48 61 67-33 42-49
        26-18Zm149 20-26 80 38 29 26 63 60-76Zm187 38-42 79 53 24 36 42 58-60Z'
      fill='url(#ocean-mountain-shadow)'
    />
    <path
      d='m289 158 24 61 40-24-25-10Zm156-57 70 60-30 20-19-30-10-12Zm149 20 98
        96-45-24-30-17Zm187 38 105 85-54-29-28-28Z'
      fill='#c0bd97'
      opacity='.75'
    />
    <g fill='none' stroke='#bfc2a1' strokeWidth='1.5' opacity='.45'>
      <path
        d='m91 225 33 51 49 14m116-108-13 46-36 33m205-136-10 73-36 44m195-98-14 48 31
          40m170-48-27 53 41 22m-280-28 37 31 22 47'
      />
    </g>
    <path
      d='M0 307q95-52 169-24l97-39 108 48 106-38 114 44 87-27 105 37 103-19 131
        31Q1100 331 1140 347L1198 360H0Z'
      fill='#638b7d'
    />
    <path
      d='m0 307 97-32 73 8-46 18-61 18Zm266-63 108 48-69-12-29-14Zm214 10 114 44-81-18Z'
      fill='#89a18b'
    />
    <path d='M0 280h1300v80H0Z' fill='url(#ocean-mountain-mist)'/>
    <path
      d='M0 350q220-12 400-1t400 2 400 7'
      fill='none'
      stroke='#e9e1c4'
      strokeWidth='3'
      opacity='.5'
    />
  </g>
</svg>;

export default OceanMountains;

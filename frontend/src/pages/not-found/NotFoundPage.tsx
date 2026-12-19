import BoardingPass from '../../components/404/BoardingPass/BoardingPass';
import NotFoundMessage from '../../components/404/NotFoundMessage/NotFoundMessage';

import styles from './NotFoundPage.module.scss';

const NotFoundPage = () => (
  <div className={styles.page}>
    <main className={styles.content}>
      <NotFoundMessage />
      <BoardingPass />
    </main>
  </div>
);

export default NotFoundPage;

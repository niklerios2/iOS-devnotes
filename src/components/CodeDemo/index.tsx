import type {ReactNode} from 'react';
import styles from './styles.module.css';

type CodeDemoProps = {
  title: string;
  children: ReactNode;
};

export default function CodeDemo({title, children}: CodeDemoProps): ReactNode {
  return (
    <div className={styles.demo}>
      <div className={styles.titleBar}>
        <span className={styles.traffic}>
          <span className={styles.dotRed} />
          <span className={styles.dotYellow} />
          <span className={styles.dotGreen} />
        </span>
        <span className={styles.title}>{title}</span>
      </div>
      <div className={styles.body}>{children}</div>
    </div>
  );
}

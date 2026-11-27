import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';

import styles from './index.module.css';

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <div className={styles.titleRow}>
          <img
            className={styles.heroLogo}
            src={useBaseUrl('/img/swift-bird.png')}
            alt="Swift"
            width={72}
            height={72}
          />
          <Heading as="h1" className={clsx('hero__title', styles.heroTitle)}>
            {siteConfig.title}
          </Heading>
        </div>
        <p className="hero__subtitle">{siteConfig.tagline}</p>
      </div>
    </header>
  );
}

export default function Home(): ReactNode {
  return (
    <Layout
      title="Главная"
      description="Заметки по iOS-разработке: Swift, SwiftUI, UIKit">
      <HomepageHeader />
      <main>
        <section className={styles.sections}>
          <div className="container">
            <div className={styles.grid}>
              <Link className={styles.card} to="/docs/swift/overview">
                <h3>Swift</h3>
                <p>Язык, типы, concurrency и основы платформы.</p>
              </Link>
              <Link className={styles.card} to="/docs/swiftui/overview">
                <h3>SwiftUI</h3>
                <p>Декларативный UI, состояние и навигация.</p>
              </Link>
              <Link className={styles.card} to="/docs/uikit/overview">
                <h3>UIKit</h3>
                <p>Классический UIKit и интеграция со SwiftUI.</p>
              </Link>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}

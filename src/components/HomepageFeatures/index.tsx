import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

type FeatureItem = {
  title: string;
  description: string;
  to: string;
  badge?: string;
};

const NewFeatures: FeatureItem[] = [
  {
    title: 'Hiking map',
    description: 'Browse your activities on a map with contours, hill shading and marked trails.',
    to: '/docs/strava/features#map-explorer',
  },
  {
    title: 'Explored areas',
    description: "See which places you haven't visited yet, or collect explorer tiles.",
    to: '/docs/strava/features#explored-areas',
  },
  {
    title: 'When was I here?',
    description: 'Right-click the map to list every recorded activity that passed that spot.',
    to: '/docs/strava/features#when-was-i-here',
  },
  {
    title: 'Strava archive import',
    description: 'Bring in your history from the ZIP file Strava sends you.',
    to: '/docs/strava/syncing#import-a-strava-archive-beta',
    badge: 'Beta',
  },
];

const CoreFeatures: FeatureItem[] = [
  {
    title: 'All your activities on one map',
    description: 'Sync with Strava or import GPX, FIT and TCX files, then filter by sport and date.',
    to: '/docs/strava/features#map-explorer',
  },
  {
    title: 'Plan routes',
    description: 'Follow trails or draw straight lines, check the elevation profile and export a GPX file.',
    to: '/docs/strava/features#create-route',
  },
  {
    title: 'Your library stays in your browser',
    description: 'No TrailRoam account, ads or analytics. See what each online feature sends.',
    to: '/docs/strava/privacy',
  },
];

function Feature({title, description, to, badge, columns}: FeatureItem & {columns: 3 | 4}) {
  return (
    <div className={clsx('col margin-bottom--lg', columns === 4 ? 'col--3' : 'col--4')}>
      <Link className={clsx('card padding--lg', styles.featureCard)} to={to}>
        <Heading as="h3">
          {title}
          {badge && <span className={clsx('badge badge--secondary', styles.badge)}>{badge}</span>}
        </Heading>
        <p className="margin-bottom--none">{description}</p>
      </Link>
    </div>
  );
}

export default function HomepageFeatures(): ReactNode {
  return (
    <div className={clsx('container', styles.features)}>
      <section>
        <Heading as="h2">What you can do with TrailRoam for Strava</Heading>
        <div className="row">
          {CoreFeatures.map((item) => (
            <Feature key={item.title} columns={3} {...item} />
          ))}
        </div>
      </section>
      <section>
        <Heading as="h2">New in 2.1</Heading>
        <div className="row">
          {NewFeatures.map((item) => (
            <Feature key={item.title} columns={4} {...item} />
          ))}
        </div>
        <p>
          Read the release notes for <Link to="/blog/trailroam-for-strava-v2.1.0">2.1.0</Link> and{' '}
          <Link to="/blog/trailroam-for-strava-v2.0.0">2.0.0</Link>.
        </p>
      </section>
    </div>
  );
}

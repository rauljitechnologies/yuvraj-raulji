import type { Metadata } from 'next';
import { PlatformPage } from '../../components/platform/platform-page';
import { OG_EXPERTISE, SITE_URL } from '../../lib/site';
import { TECHNOLOGIES_BY_SLUG } from '../../lib/technology';
import '../platform.css';

/**
 * /magento/
 *
 * Moved here from /expertise/magento-2/, which now redirects. The slug is
 * /magento/ rather than /magento-2/ because that is the query people search.
 */
const tech = TECHNOLOGIES_BY_SLUG.magento;

export const metadata: Metadata = {
  title: tech.title,
  description: tech.description,
  keywords: [
    'Magento',
    'Magento 2',
    'Adobe Commerce',
    'enterprise commerce',
    'Magento development consultant',
    'Magento performance',
    'Magento integrations',
    'Magento AI',
    'Magento headless',
  ],
  alternates: { canonical: `${SITE_URL}/magento/` },
  openGraph: {
    title: tech.title,
    description: tech.description,
    url: `${SITE_URL}/magento/`,
    siteName: 'Yuvraj Raulji',
    type: 'article',
    locale: 'en_US',
    images: [OG_EXPERTISE],
  },
  twitter: {
    card: 'summary_large_image',
    title: tech.title,
    description: tech.description,
    images: [OG_EXPERTISE],
  },
};

export default function Magento() {
  return <PlatformPage tech={tech} tone="orange" />;
}

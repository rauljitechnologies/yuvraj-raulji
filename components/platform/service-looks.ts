import type { PortraitName } from '../chrome/portrait-frame';
import { LOOKS } from './looks';

/**
 * Colour and portrait for the service pages. A service under a platform takes
 * the platform's colour; a /services/ page takes the colour of its subject.
 */
type ServiceLook = { tone: string; photo: PortraitName };

const POSES: readonly PortraitName[] = ['glass', 'laptop', 'suit', 'olive', 'polo', 'dusk', 'mono'];

/** Neighbouring services, and the platform page above them, show different portraits. */
export function platformServiceLook(platform: string, index: number): ServiceLook {
  const { tone, photo } = LOOKS[platform];
  const poses = POSES.filter((p) => p !== photo);
  return { tone, photo: poses[index % poses.length] };
}

export const SERVICE_LOOKS: Record<string, ServiceLook> = {
  'magento-development': { tone: 'orange', photo: 'glass' },
  'adobe-commerce-development': { tone: 'orange', photo: 'suit' },
  'shopify-development': { tone: 'green', photo: 'laptop' },
  'shopify-plus-development': { tone: 'green', photo: 'suit' },
  'headless-commerce': { tone: 'teal', photo: 'dusk' },
  'performance-optimization': { tone: 'teal', photo: 'olive' },
  'api-integration': { tone: 'teal', photo: 'polo' },
  'nextjs-development': { tone: 'graphite', photo: 'laptop' },
  'nodejs-development': { tone: 'graphite', photo: 'polo' },
  'full-stack-development': { tone: 'graphite', photo: 'glass' },
  'ecommerce-development': { tone: 'purple', photo: 'olive' },
  'custom-module-development': { tone: 'purple', photo: 'laptop' },
  'conversion-rate-optimization': { tone: 'purple', photo: 'suit' },
  'ecommerce-architecture': { tone: 'cocoa', photo: 'suit' },
  'ecommerce-migration': { tone: 'cocoa', photo: 'dusk' },
  'ecommerce-maintenance': { tone: 'steel', photo: 'polo' },
  'ecommerce-dashboard': { tone: 'blue', photo: 'dusk' },
  'erp-crm-integration': { tone: 'steel', photo: 'suit' },
  'workflow-automation': { tone: 'steel', photo: 'glass' },
  'ai-ecommerce-development': { tone: 'royal', photo: 'laptop' },
  'generative-ai': { tone: 'royal', photo: 'glass' },
  'ai-agents': { tone: 'indigo', photo: 'dusk' },
  'rag-llm-applications': { tone: 'indigo', photo: 'olive' },
  'analytics-tracking': { tone: 'indigo', photo: 'laptop' },
  'moengage-webengage-integration': { tone: 'purple', photo: 'olive' },
  'technical-seo': { tone: 'bronze', photo: 'polo' },
  'ecommerce-seo': { tone: 'bronze', photo: 'laptop' },
  'geo-aeo-optimization': { tone: 'bronze', photo: 'glass' },
  'search-experience-optimization': { tone: 'blue', photo: 'olive' },
};

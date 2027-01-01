/**
 * Three section headings per service page, written for that page.
 *
 * The template used to print the same ten headings ("The short answer.",
 * "Straight answers.") on all twenty-seven pages, so whichever two a reader
 * opened looked like one page with the nouns swapped. Each array is held as
 * lines; the last one takes the serif accent.
 *
 *   problems  over the comparison panel
 *   about     over the explanation
 *   process   beside the step rail
 */
export interface ServiceHeadings {
  problems: readonly string[];
  about: readonly string[];
  process: readonly string[];
}

export const SERVICE_HEADINGS: Record<string, ServiceHeadings> = {
  'magento-development': { problems: ['Is Magento slowing', 'your team down?'], about: ['What I build', 'on Magento 2.'], process: ['How a Magento', 'build runs.'] },
  'shopify-development': { problems: ['When a Shopify theme', 'stops being enough.'], about: ['What I build', 'on Shopify.'], process: ['How a Shopify', 'project runs.'] },
  'full-stack-development': { problems: ['When spreadsheets', 'are running the business.'], about: ['Portals, tools', 'and internal apps.'], process: ['From a rough idea', 'to a working app.'] },
  'headless-commerce': { problems: ['Does your store', 'need to go headless?'], about: ['What headless', 'changes for you.'], process: ['How a headless', 'build runs.'] },
  'ecommerce-architecture': { problems: ['Decisions that get', 'expensive later.'], about: ['What you get', 'before the build.'], process: ['How I reach', 'a recommendation.'] },
  'generative-ai': { problems: ['Where AI projects', 'usually get stuck.'], about: ['Generative AI', 'inside a store.'], process: ['From use case', 'to live feature.'] },
  'api-integration': { problems: ['When your systems', 'do not agree.'], about: ['What an integration', 'has to handle.'], process: ['How an integration', 'gets built.'] },
  'ecommerce-development': { problems: ['Starting a store,', 'or replacing one.'], about: ['What a full', 'store build covers.'], process: ['From platform choice', 'to launch day.'] },
  'ecommerce-maintenance': { problems: ['What happens when', 'nobody looks after it.'], about: ['What monthly', 'support includes.'], process: ['How support', 'works month to month.'] },
  'performance-optimization': { problems: ['Is your store', 'losing people to speed?'], about: ['What makes', 'a store slow.'], process: ['Measure first,', 'then fix.'] },
  'adobe-commerce-development': { problems: ['Paying for Adobe Commerce,', 'using half of it?'], about: ['What the licence', 'adds to Magento.'], process: ['How an Adobe Commerce', 'project runs.'] },
  'shopify-plus-development': { problems: ['Is Plus earning', 'its monthly fee?'], about: ['What Plus lets', 'you build.'], process: ['How a Shopify Plus', 'project runs.'] },
  'nextjs-development': { problems: ['Problems I see', 'in Next.js projects.'], about: ['Next.js and React', 'for commerce.'], process: ['How a frontend', 'build runs.'] },
  'custom-module-development': { problems: ['When no extension', 'does what you need.'], about: ['Modules and apps', 'that survive upgrades.'], process: ['From requirement', 'to released module.'] },
  'erp-crm-integration': { problems: ['When stock and orders', 'do not match.'], about: ['Connecting the store', 'to the back office.'], process: ['How an ERP', 'integration runs.'] },
  'workflow-automation': { problems: ['Work your team', 'should not be retyping.'], about: ['What can be', 'automated safely.'], process: ['From manual task', 'to running workflow.'] },
  'ai-ecommerce-development': { problems: ['Why AI added later', 'often disappoints.'], about: ['A store planned', 'with AI in mind.'], process: ['How an AI-ready', 'store gets built.'] },
  'technical-seo': { problems: ['Why good pages', 'do not show up.'], about: ['Finding the cause', 'behind the warnings.'], process: ['How a technical SEO', 'project runs.'] },
  'ecommerce-seo': { problems: ['What holds back', 'store pages in search.'], about: ['SEO for a catalogue,', 'not a brochure site.'], process: ['Where I start', 'on a store.'] },
  'conversion-rate-optimization': { problems: ['Traffic is coming.', 'Orders are not.'], about: ['How I look', 'at a funnel.'], process: ['From first look', 'to measured change.'] },
  'analytics-tracking': { problems: ['Can you trust', 'your GA4 numbers?'], about: ['Getting tracking', 'back in order.'], process: ['How the setup', 'gets done.'] },
  'search-experience-optimization': { problems: ['When visitors arrive', 'and leave again.'], about: ['SEO and conversion,', 'looked at together.'], process: ['How I work through', 'your search traffic.'] },
  'geo-aeo-optimization': { problems: ['What AI says', 'about your business.'], about: ['What helps you', 'get cited.'], process: ['How AI visibility', 'work runs.'] },
  'ai-agents': { problems: ['Which jobs', 'suit an agent?'], about: ['How I build', 'an agent.'], process: ['From watching the work', 'to letting it act.'] },
  'rag-llm-applications': { problems: ['When nobody can', 'find the answer.'], about: ['How RAG works', 'on your documents.'], process: ['From real questions', 'to a live assistant.'] },
  'ecommerce-migration': { problems: ['Thinking about', 'changing platform?'], about: ['What a migration', 'really involves.'], process: ['From inventory', 'to launch week.'] },
  'moengage-webengage-integration': { problems: ['When messages reach', 'the wrong person.'], about: ['The tool is easy.', 'The events are not.'], process: ['From test order', 'to live campaign.'] },
  'ecommerce-dashboard': { problems: ['When every system', 'tells a different story.'], about: ['One number,', 'one owner.'], process: ['From five numbers', 'to one screen.'] },
  'nodejs-development': { problems: ['When a plugin', 'cannot carry the load.'], about: ['Where a Node.js', 'service fits.'], process: ['How a backend', 'service gets built.'] },
};

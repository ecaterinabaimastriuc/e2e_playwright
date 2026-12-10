import AxeBuilder from '@axe-core/playwright';
import { Page, TestInfo } from '@playwright/test';
import { knownIssues } from './knownIssues';

const WCAG_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'];

export interface Violation {
  rule: string;
  impact: string;
  help: string;
  helpUrl: string;
  nodes: string[];
}

export async function scanPage(page: Page, pageName: string, testInfo: TestInfo): Promise<Violation[]> {
  const results = await new AxeBuilder({ page }).withTags(WCAG_TAGS).analyze();

  await testInfo.attach(`axe-${pageName}.json`, {
    body: JSON.stringify(results.violations, null, 2),
    contentType: 'application/json',
  });

  const ignored = new Set(knownIssues.filter((issue) => issue.pages.includes(pageName)).map((issue) => issue.rule));

  return results.violations
    .filter((violation) => !ignored.has(violation.id))
    .map((violation) => ({
      rule: violation.id,
      impact: violation.impact ?? 'unknown',
      help: violation.help,
      helpUrl: violation.helpUrl,
      nodes: violation.nodes.map((node) => node.target.join(' ')),
    }));
}

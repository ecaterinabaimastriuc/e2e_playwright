// Explains how to handle visual failures. Reads the downloaded report artifacts (artifacts/playwright-report-<project>/),
// writes a run summary and posts one comment on the commit. Does nothing when no screenshot diff exists.
import { appendFileSync, existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const root = 'artifacts';

function diffImages(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return diffImages(path);
    return entry.name.endsWith('-diff.png') ? [entry.name.replace(/-diff\.png$/, '')] : [];
  });
}

const failures = [];
if (existsSync(root)) {
  for (const artifact of readdirSync(root)) {
    const project = artifact.replace('playwright-report-', '');
    for (const screen of new Set(diffImages(join(root, artifact)))) {
      failures.push(`- ${screen} (${project})`);
    }
  }
}

if (failures.length === 0) {
  console.log('No visual differences found; the failure is something else.');
  process.exit(0);
}

const { GITHUB_SERVER_URL, GITHUB_REPOSITORY, GITHUB_RUN_ID, GITHUB_SHA, GITHUB_API_URL, GITHUB_TOKEN } = process.env;
const runUrl = `${GITHUB_SERVER_URL}/${GITHUB_REPOSITORY}/actions/runs/${GITHUB_RUN_ID}`;

const message = `## Visual differences found

${failures.join('\n')}

Open the \`playwright-report-<project>\` artifacts of [this run](${runUrl}) to see the expected, actual and diff images.

**If the change is intended**, retake the baselines:
1. Actions → E2E tests → Run workflow → tick \`update_snapshots\`.
2. Download the \`linux-baselines-<project>\` artifacts into \`snapshots/linux/<project>/\`.
3. Commit and push the new images.

**If it is not intended**, fix the page or the test.
`;

appendFileSync(process.env.GITHUB_STEP_SUMMARY, message);

const response = await fetch(`${GITHUB_API_URL}/repos/${GITHUB_REPOSITORY}/commits/${GITHUB_SHA}/comments`, {
  method: 'POST',
  headers: {
    Authorization: `Bearer ${GITHUB_TOKEN}`,
    Accept: 'application/vnd.github+json',
  },
  body: JSON.stringify({ body: message }),
});
if (!response.ok) {
  // The summary above already holds the message, so a refused comment must not hide the test failure.
  console.log(`Could not post the commit comment: ${response.status} ${await response.text()}`);
}

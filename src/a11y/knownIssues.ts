export interface KnownIssue {
  rule: string;
  pages: string[];
  reason: string;
}

// Existing violations on the application under test. Anything not listed here fails the scan.
export const knownIssues: KnownIssue[] = [];

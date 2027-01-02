export declare const GRACE_MS: number;
export interface UnpublishedCommit {
  sha: string;
  date: string;
  subject: string;
}
export declare function commitOf(body: string): string | null;
export declare function verdict(input: {
  site: string;
  live: string | null;
  unpublished: UnpublishedCommit[] | null;
  now: number;
}): { behind: boolean; text: string };

import { CopyStatus } from '../CopyableId/CopyStatus';

export interface CopyLinkLabels {
  copy: string;
  copied: string;
  failed: string;
}

/** The button label for a copy status. */
export function copyStatusLabel(status: CopyStatus, labels: CopyLinkLabels): string {
  if (status === CopyStatus.Copied) return labels.copied;
  if (status === CopyStatus.Failed) return labels.failed;
  return labels.copy;
}

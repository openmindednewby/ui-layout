import { CopyStatus } from '../CopyableId/CopyStatus';

export interface CopyLinkLabels {
  copy: string;
  copied: string;
  failed: string;
}

/** Shows a visible confirmation after a copy; a toast bus from `@dloizides/ui-feedback` fits. */
export interface CopyLinkNotifier {
  success: (text: string) => void;
  error: (text: string) => void;
}

/** The button label for a copy status. */
export function copyStatusLabel(status: CopyStatus, labels: CopyLinkLabels): string {
  if (status === CopyStatus.Copied) return labels.copied;
  if (status === CopyStatus.Failed) return labels.failed;
  return labels.copy;
}

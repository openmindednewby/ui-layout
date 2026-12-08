import { ListDetailPane } from './ListDetailPane';

/** Which panes are on screen. */
export interface ListDetailVisibility {
  list: boolean;
  detail: boolean;
}

/** Wide shows both panes; narrow shows one, or the list with the detail below it when Both is asked for. */
export function resolveListDetailPanes(wide: boolean, narrowPane: ListDetailPane, hasDetail: boolean): ListDetailVisibility {
  if (wide) return { list: true, detail: true };
  if (narrowPane === ListDetailPane.Both) return { list: true, detail: hasDetail };
  const detail = narrowPane === ListDetailPane.Detail && hasDetail;
  return { list: !detail, detail };
}

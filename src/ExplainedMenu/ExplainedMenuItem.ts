export interface ExplainedMenuItem<TKey extends string = string> {
  key: TKey;
  label: string;
  name: string;
  text: string;
  isOff: boolean;
  testID: string;
}

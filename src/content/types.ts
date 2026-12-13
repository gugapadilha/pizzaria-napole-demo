/** `confirmed` facts have a source we read; `toConfirm` must be checked with the owner. */
export type FactStatus = "confirmed" | "toConfirm";

export interface Fact<T> {
  value: T;
  status: FactStatus;
  source: string;
  checkedOn: string;
}

import fontWeight from "../primitives/font-weight.json";

type NestedKeys<T> = T extends object
  ? {
      [K in keyof T]: `${K & string}` | `${K & string}-${NestedKeys<T[K]>}`;
    }[keyof T]
  : never;

type GenerateFontWeightTypes = NestedKeys<typeof fontWeight.fontWeight>;

export type FontWeightType = `var(--fontWeight-${GenerateFontWeightTypes})`;

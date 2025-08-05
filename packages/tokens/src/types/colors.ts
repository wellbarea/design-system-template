import colors from "../primitives/colors.json";

type NestedKeys<T> = T extends object
  ? {
      [K in keyof T]: `${K & string}` | `${K & string}-${NestedKeys<T[K]>}`;
    }[keyof T]
  : never;

type GenerateColorTypes = NestedKeys<typeof colors.colors>;

export type ColorType = `var(--colors-${GenerateColorTypes})`;

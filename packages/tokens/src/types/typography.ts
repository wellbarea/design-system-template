import typography from "../primitives/typography.json";

type NestedKeys<T> = T extends object
  ? {
      [K in keyof T]: `${K & string}` | `${K & string}-${NestedKeys<T[K]>}`;
    }[keyof T]
  : never;

type GenerateTypographyTypes = NestedKeys<typeof typography.typography>;

export type TypographyType = `var(--typography-${GenerateTypographyTypes})`;

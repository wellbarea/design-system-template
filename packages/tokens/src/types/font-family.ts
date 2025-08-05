import fontFamily from "../primitives/font-family.json";

type NestedKeys<T> = T extends object
  ? {
      [K in keyof T]: `${K & string}` | `${K & string}-${NestedKeys<T[K]>}`;
    }[keyof T]
  : never;

type GenerateFontFamilyTypes = NestedKeys<typeof fontFamily.fontFamily>;

export type FontFamilyType = `var(--fontFamily-${GenerateFontFamilyTypes})`;

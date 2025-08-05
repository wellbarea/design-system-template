import spacing from "../primitives/spacing.json";

type NestedKeys<T> = T extends object
  ? {
      [K in keyof T]: `${K & string}` | `${K & string}-${NestedKeys<T[K]>}`;
    }[keyof T]
  : never;

type GenerateSpacingTypes = NestedKeys<typeof spacing.spacing>;

export type SpacingType = `var(--spacing-${GenerateSpacingTypes})`;

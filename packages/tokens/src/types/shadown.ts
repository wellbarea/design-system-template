import shadow from "../primitives/shadown.json";

type NestedKeys<T> = T extends object
  ? {
      [K in keyof T]: `${K & string}` | `${K & string}-${NestedKeys<T[K]>}`;
    }[keyof T]
  : never;

type GenerateShadowTypes = NestedKeys<typeof shadow.shadow>;

export type ShadowType = `var(--shadow-${GenerateShadowTypes})`;

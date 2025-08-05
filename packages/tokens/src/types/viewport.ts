import viewport from "../primitives/viewport.json";

type NestedKeys<T> = T extends object
  ? {
      [K in keyof T]: `${K & string}` | `${K & string}-${NestedKeys<T[K]>}`;
    }[keyof T]
  : never;

type GenerateViewportTypes = NestedKeys<typeof viewport.viewport>;

export type ViewportType = `var(--viewport-${GenerateViewportTypes})`;

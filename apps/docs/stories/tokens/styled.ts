import { styled } from "styled-components";

export const Section = styled.section`
  margin-bottom: 24px;
`;

export const CategoryTitle = styled.h2`
  margin: 8px 0 12px;
  text-transform: capitalize;
  font-size: 16px;
  color: #111;
`;

export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 16px;
`;

export const GridTypography = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  flex-wrap: wrap;
`;

export const CardTypography = styled.div`
  padding-bottom: 16px;
  border-bottom: 1px solid #eee;
`;

export const Card = styled.div`
  background: transparent;
  border-radius: 0;
  overflow: visible;
  box-shadow: none;
  border: none;
  padding: 10px 12px;
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const Swatch = styled.div<{ $color?: string }>`
  width: 100%;
  aspect-ratio: 1 / 1;
  min-height: 120px;
  background: ${(p) => p.$color ?? "transparent"};
`;

export const Preview = styled.div<{ $w?: string }>`
  width: ${(p) => p.$w ?? "100%"};
  max-width: 100%;
  height: 60px;
  background: linear-gradient(90deg, #eef2ff, #f6f9ff);
  border: none;
`;

export const Bar = styled.div<{ $h: string }>`
  height: ${(p) => p.$h};
  background: linear-gradient(90deg, #111, #666);
`;

export const Sample = styled.div<{
  $size?: string;
  $lineHeight?: string;
  $weight?: string | number;
  $family?: string;
  $spacing?: string;
}>`
  padding: 12px 0;
  font-size: ${(p) => p.$size ?? "16px"};
  line-height: ${(p) => p.$lineHeight ?? "24px"};
  font-weight: ${(p) => p.$weight ?? 400};
  font-family: ${(p) => p.$family ?? "inherit"};
  letter-spacing: ${(p) => p.$spacing ?? "normal"};
  color: #111;
  white-space: normal;
`;

export const Info = styled.div`
  padding: 8px 0 0 0;
  font-family:
    ui-monospace, SFMono-Regular, Menlo, Monaco, "Roboto Mono", monospace;
  font-size: 13px;
  text-align: left;
  color: #111;
`;

export const Name = styled.div`
  font-weight: 600;
  margin-bottom: 6px;
`;

export const Value = styled.div`
  color: #666;
  font-size: 13px;
`;

export const VarLabel = styled.code`
  display: block;
  font-size: 12px;
  padding: 4px 6px;
  color: #111;
  border-radius: 4px;
  margin-top: 8px;
  word-break: break-word;
`;

export const ItemGrid = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: flex-start;
`;

export const Item = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const Box = styled.div`
  width: 200px;
  height: 200px;
`;

export const Label = styled.div`
  font-size: 12px;
  color: #666;
  word-break: break-word;
`;

import { Button } from "src/atoms/buttons";

export interface CardProps {
  title: string;
  description: string;
  onAction?: () => void;
}

export function Card({ title, description, onAction }: CardProps) {
  return (
    <div
      style={{
        border: "1px solid #ddd",
        padding: "16px",
        borderRadius: "8px",
        maxWidth: "300px",
      }}
    >
      <h3>{title}</h3>
      <p>{description}</p>
      {onAction ? <Button onClick={onAction}>Action</Button> : null}
    </div>
  );
}

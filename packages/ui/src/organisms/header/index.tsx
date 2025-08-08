import { Button } from "src/atoms/buttons";

export interface HeaderProps {
  title: string;
}

export function Header({ title }: HeaderProps) {
  return (
    <header
      style={{
        padding: "16px",
        background: "var(--color-primary, #007bff)",
        color: "#fff",
        display: "flex",
        justifyContent: "space-between",
      }}
    >
      <h1>{title}</h1>
      <Button>Login</Button>
    </header>
  );
}

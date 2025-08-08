import { Header } from "src/organisms/header";

export interface DefaultLayoutProps {
  children: React.ReactNode;
}

export function DefaultLayout({ children }: DefaultLayoutProps) {
  return (
    <div>
      <Header title="My Design System" />
      <main style={{ padding: "16px" }}>{children}</main>
    </div>
  );
}

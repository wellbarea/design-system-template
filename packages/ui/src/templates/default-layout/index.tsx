import { DefaultLayoutRoot, Footer } from "./styles";

export interface DefaultLayoutProps {
  children: React.ReactNode;
  /** 'light' | 'dark' theme token */
  theme?: "light" | "dark";
  /** show or hide a small footer */
  showFooter?: boolean;
  /** site title used in footer and defaults */
  siteTitle?: string;
}

export function DefaultLayout({
  children,
  theme = "light",
  showFooter = true,
  siteTitle = "My Design System",
}: DefaultLayoutProps): React.ReactElement {
  const year = new Date().getFullYear();

  return (
    <DefaultLayoutRoot $theme={theme}>
      {children}
      {showFooter ? <Footer>{`© ${year} ${siteTitle}`}</Footer> : null}
    </DefaultLayoutRoot>
  );
}

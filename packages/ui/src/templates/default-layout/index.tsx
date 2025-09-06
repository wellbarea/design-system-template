import { Header, type HeaderProps } from "src/organisms/header";
import { DefaultLayoutRoot, Main, Footer } from "./styles";

export interface DefaultLayoutProps {
  children: React.ReactNode;
  /** 'light' | 'dark' theme token */
  theme?: "light" | "dark";
  /** max width of the content area (px or css unit) */
  containerWidth?: string | number;
  /** padding for the content area (px or css unit) */
  padding?: string | number;
  /** page background (color, gradient, image) */
  background?: string;
  /** extra className applied to the root */
  className?: string;
  /** show or hide a small footer */
  showFooter?: boolean;
  /** header specific overrides */
  header?: HeaderProps;
  /** site title used in footer and defaults */
  siteTitle?: string;
}

export function DefaultLayout({
  children,
  theme = "light",
  containerWidth = "1200px",
  padding = 16,
  background = "transparent",
  className = "",
  showFooter = true,
  header = { navItems: [], sticky: true, variant: "default", height: 64 },
  siteTitle = "My Design System",
}: DefaultLayoutProps): React.ReactElement {
  const paddingValue = typeof padding === "number" ? `${padding}px` : padding;
  const maxWidthValue =
    typeof containerWidth === "number" ? `${containerWidth}px` : containerWidth;
  const year = new Date().getFullYear();

  return (
    <DefaultLayoutRoot
      $background={background}
      $theme={theme}
      className={className}
    >
      <Header {...header} />

      <Main $maxWidth={maxWidthValue} $padding={paddingValue}>
        {children}
      </Main>

      {showFooter ? <Footer>{`© ${year} ${siteTitle}`}</Footer> : null}
    </DefaultLayoutRoot>
  );
}

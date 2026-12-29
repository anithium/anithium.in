import type { ReactNode } from "react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";

export function PageLayout({ children }: { children: ReactNode }) {
  return <><SiteHeader /><main id="main-content" tabIndex={-1}>{children}</main><SiteFooter /></>;
}

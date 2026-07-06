import type { Metadata } from "next";
import "./globals.css";
import { CmsProvider } from "@/components/cms-provider";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Bunbun | AI Brand Website Template",
  description: "A premium reusable brand website template with demo CMS management."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <CmsProvider>
          <SiteHeader />
          {children}
          <SiteFooter />
        </CmsProvider>
      </body>
    </html>
  );
}

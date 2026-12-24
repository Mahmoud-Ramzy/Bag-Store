import type { Metadata } from "next";
import { Geist_Mono, IBM_Plex_Sans_Arabic } from "next/font/google";
import { DirectionProvider } from "@/components/shared/direction-provider";
import { siteConfig } from "@/config/site";
import "./globals.css";

/**
 * Temporary neutral Arabic + Latin font pairing.
 * TODO: Swap once the client finalizes the brand typography.
 */
const fontSans = IBM_Plex_Sans_Arabic({
  variable: "--font-ibm-plex-arabic",
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: siteConfig.nameAr,
    template: `%s | ${siteConfig.nameAr}`,
  },
  description: siteConfig.descriptionAr,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const locale = siteConfig.defaultLocale;
  const dir = siteConfig.localeDirections[locale];

  return (
    <html
      lang={locale}
      dir={dir}
      className={`${fontSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <DirectionProvider dir={dir}>{children}</DirectionProvider>
      </body>
    </html>
  );
}

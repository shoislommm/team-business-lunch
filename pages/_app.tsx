import type { AppProps } from "next/app";
import { Golos_Text, Manrope } from "next/font/google";
import { LanguageProvider } from "@/components/providers/LanguageProvider";
import "@/styles/globals.css";

const display = Golos_Text({
  subsets: ["latin", "latin-ext", "cyrillic", "cyrillic-ext"],
  weight: ["700", "800", "900"],
  variable: "--font-display",
  display: "swap",
});

const sans = Manrope({
  subsets: ["latin", "latin-ext", "cyrillic"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

export default function App({ Component, pageProps }: AppProps) {
  return (
    <div className={`${display.variable} ${sans.variable} font-sans`}>
      <LanguageProvider>
        <Component {...pageProps} />
      </LanguageProvider>
    </div>
  );
}

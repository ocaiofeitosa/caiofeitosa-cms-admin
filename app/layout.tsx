import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { AuthProvider } from "@/components/providers/auth-provider";

export const instant = false;

const visuelt = localFont({
  src: [
    { path: "./fonts/VisueltPro-Light.woff2", weight: "300", style: "normal" },
    {
      path: "./fonts/VisueltPro-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    { path: "./fonts/VisueltPro-Medium.woff2", weight: "500", style: "normal" },
    { path: "./fonts/VisueltPro-Bold.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-visuelt",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://admin.caiofeitosa.com.br"),
  title: {
    default: "Admin | Caio Feitosa",
    template: "%s | Admin Caio Feitosa",
  },
  description:
    "Painel administrativo do portfólio de Caio Feitosa: gerenciamento de projetos e categorias.",
  applicationName: "Admin Caio Feitosa",
  authors: [{ name: "Caio Feitosa", url: "https://caiofeitosa.com.br" }],
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${visuelt.variable} h-full antialiased`}>
      <body className="min-h-screen bg-ink/5 text-ink">
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}

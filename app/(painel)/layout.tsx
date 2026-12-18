import type { Metadata } from "next";
import { Inter, Roboto } from "next/font/google";
import "./globals.css";
import SidebarCMS from "@/components/layout/sidebar";
import { AuthProvider } from "@/components/providers/auth-provider";

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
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
    <html
      lang="pt-BR"
      className={`${roboto.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-screen flex bg-ink/5 text-ink">
        <AuthProvider>
          <SidebarCMS />
          <main className="flex-1 min-w-0">{children}</main>
        </AuthProvider>
      </body>
    </html>
  );
}

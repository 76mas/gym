import { Cairo } from "next/font/google";
import "./globals.css";
import LayoutWrapper from "@/components/LayoutWrapper";
import { ThemeProvider } from "@/components/ThemeProvider";
import { headers } from "next/headers";

const cairo = Cairo({
  subsets: ["arabic"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-cairo",
});

export const metadata = {
  title: "الخشن | نظام الجيم المتكامل",
  description:
    "نظام شامل لإدارة الاشتراكات واللاعبين والمناهج التدريبية للصالات الرياضية",
  icons: {
    icon: "/images/logo2.png",
    apple: "/images/logo2.png",
  },
};

export default async function RootLayout({ children }) {
  const headersList = await headers();
  const host = headersList.get("host") || "";

  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${cairo.variable} h-full antialiased`}
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cairo:wght@300;400;500;600;700;800;900&family=Outfit:wght@300;400;500;600;700;800;900&family=Beiruti:wght@200..900&family=El+Messiri:wght@400..700&family=Mada:wght@200..900&family=Marhey:wght@300..700&family=Playpen+Sans+Arabic:wght@100..800&display=swap"
          rel="stylesheet"
        />

        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playpen+Sans+Arabic:wght@100..800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        style={{
          background: "var(--bg-primary)",
          color: "var(--text-primary)",
          minHeight: "100vh",
          transition: "background-color 0.3s ease, color 0.3s ease",
        }}
        className="font-sans no-scroll-bar"
      >
        <ThemeProvider>
          <LayoutWrapper host={host}>{children}</LayoutWrapper>
        </ThemeProvider>
      </body>
    </html>
  );
}

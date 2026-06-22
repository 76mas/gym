import { Cairo } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/Sidebar";
import { ThemeProvider } from "@/components/ThemeProvider";

const cairo = Cairo({
  subsets: ["arabic"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-cairo",
});

export const metadata = {
  title: "GymOS | نظام الجيم المتكامل",
  description:
    "نظام شامل لإدارة الاشتراكات واللاعبين والمناهج التدريبية للصالات الرياضية",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${cairo.variable} h-full antialiased`}
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Beiruti:wght@200..900&family=El+Messiri:wght@400..700&family=Mada:wght@200..900&family=Marhey:wght@300..700&family=Playpen+Sans+Arabic:wght@100..800&display=swap"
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
        className="font-sans"
      >
        <ThemeProvider>
          <div className="min-h-screen flex flex-col lg:flex-row relative">
            {/* Right floating sidebar */}
            <Sidebar />

            {/* Left main content */}
            <main
              className="flex-1 lg:mr-[284px] p-4 md:p-6 lg:p-8 pt-20 lg:pt-8 transition-all duration-300"
              style={{ minHeight: "100vh" }}
            >
              {children}
            </main>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}

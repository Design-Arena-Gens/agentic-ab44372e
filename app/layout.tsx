import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "АвтоСервис - Профессиональный ремонт и обслуживание автомобилей",
  description: "Качественный ремонт автомобилей, заказ запчастей под ключ. Опытная команда специалистов к вашим услугам.",
  keywords: "автосервис, ремонт автомобилей, запчасти, техобслуживание, диагностика",
  openGraph: {
    title: "АвтоСервис - Профессиональный ремонт",
    description: "Качественный ремонт автомобилей, заказ запчастей под ключ",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body className="antialiased bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 min-h-screen">
        {children}
      </body>
    </html>
  );
}

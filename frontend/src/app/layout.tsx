import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import TelegramProvider from "@/providers/TelegramProvider";
import "../styles/globals.css";

const inter = Inter({ subsets: ["latin"] });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });

export const metadata: Metadata = {
  title: "Pizza Delivery",
  description: "Order delicious pizzas via Telegram",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script src="https://telegram.org/js/telegram-web-app.js" async></script>
      </head>
      <body className={`${inter.className} ${playfair.variable}`} suppressHydrationWarning>
        <TelegramProvider>
          {children}
        </TelegramProvider>
      </body>
    </html>
  );
}

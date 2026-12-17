import type { Metadata } from "next";
import { SITE_URL } from "./_components/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "披薩多益 Pizza TOEIC",
    template: "%s｜披薩多益 Pizza TOEIC",
  },
  description:
    "披薩多益(Pizza TOEIC)幫台灣多益考生每天 5 分鐘背英文單字。免註冊、免帳號,學習進度存在裝置本機。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-Hant" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

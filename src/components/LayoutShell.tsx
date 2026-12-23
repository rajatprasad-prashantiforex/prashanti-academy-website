"use client";

import { usePathname } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const HIDE_CHROME_ROUTES = [
  "/webinar/stock-market-analysis",
  "/stock-market-webinar",
  "/webinar/thank-you"
];

export default function LayoutShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const hideChrome = HIDE_CHROME_ROUTES.some((route) =>
    pathname.startsWith(route)
  );

  return (
    <>
      {!hideChrome && <Header />}
      {children}
      {!hideChrome && <Footer />}
    </>
  );
}

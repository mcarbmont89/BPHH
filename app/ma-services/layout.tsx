import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Servicios M&A",
  description: "Botic Partners.",
  alternates: { canonical: "/ma-services" },
  robots: { index: false, follow: true },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}

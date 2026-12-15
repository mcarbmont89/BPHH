import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Talento freelance",
  description: "Botic Partners.",
  alternates: { canonical: "/freelance-talent" },
  robots: { index: false, follow: true },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}

import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Scouting estratégico: socios, inversores y compradores en Europa",
  alternates: { canonical: "/scouting" },
  description:
    "Conectamos tu empresa con inversores, compradores, socios tecnológicos y alianzas en Europa. Un programa confidencial, a medida y acelerado con IA.",
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}

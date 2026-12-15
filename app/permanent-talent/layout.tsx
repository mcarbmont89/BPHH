import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Headhunting de talento permanente",
  description: "Búsqueda de perfiles directivos, comerciales y técnicos con agentes de IA y entrevistas personales. Cinco candidatos cualificados en cinco días.",
  alternates: { canonical: "/permanent-talent" },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}

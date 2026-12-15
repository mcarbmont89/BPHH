import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Aviso legal y términos de servicio",
  description: "Aviso legal y términos de servicio de Botic Partners.",
  alternates: { canonical: "/terms-of-service" },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}

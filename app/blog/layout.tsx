import type { Metadata } from "next"

export const metadata: Metadata = {
  title: { default: "Blog: talento, selección e IA", template: "%s | Botic Partners" },
  description: "Artículos de Botic Partners sobre headhunting, mercado laboral, selección de talento e inteligencia artificial aplicada a la contratación.",
  alternates: { canonical: "/blog" },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}

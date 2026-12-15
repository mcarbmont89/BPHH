export const SITE_URL = "https://www.boticpartners.com"
export const SITE_NAME = "Botic Partners"

const CMS = (process.env.NEXT_PUBLIC_CMS_URL || "").replace(/\/+$/, "")

/** Lee del CMS (solo lectura) con caché de 1 h. Si falla, devuelve null y la web sigue funcionando. */
export async function cmsGet(path: string): Promise<any | null> {
  if (!CMS) return null
  try {
    const res = await fetch(`${CMS}${path}`, { next: { revalidate: 3600 } })
    if (!res.ok) return null
    return await res.json()
  } catch {
    return null
  }
}

export function truncate(text: string, max = 158) {
  const s = (text || "").replace(/\s+/g, " ").trim()
  return s.length <= max ? s : s.slice(0, max - 1).replace(/\s+\S*$/, "") + "…"
}

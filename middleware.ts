import { NextResponse, type NextRequest } from "next/server"

/**
 * acquisition.boticpartners.com muestra la página de scouting estratégico.
 * Para que funcione, el dominio tiene que estar asignado a este proyecto en Vercel.
 */
export function middleware(req: NextRequest) {
  const host = req.headers.get("host") ?? ""
  if (host.startsWith("acquisition.") && req.nextUrl.pathname === "/") {
    const url = req.nextUrl.clone()
    url.pathname = "/scouting"
    return NextResponse.rewrite(url)
  }
  return NextResponse.next()
}

export const config = { matcher: ["/"] }

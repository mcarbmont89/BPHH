/** @type {import('next').NextConfig} */
const cmsUrl = process.env.NEXT_PUBLIC_CMS_URL
const cms = cmsUrl ? new URL(cmsUrl) : null

const nextConfig = {
  // Sin caché persistente de webpack en producción: la caché restaurada por Vercel
  // dejaba fuera del CSS las clases de Tailwind de páginas nuevas.
  webpack: (config, { dev }) => {
    if (!dev) config.cache = false
    return config
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  experimental: {
    serverActions: {
      bodySizeLimit: "10mb",
    },
  },
  images: {
    remotePatterns: [
      ...(cms
        ? [
            {
              protocol: cms.protocol.replace(":", ""), // "http" | "https"
              hostname: cms.hostname,
              port: cms.port || "",
              pathname: "/**",
            },
          ]
        : []),

      {
        protocol: "https",
        hostname: "hebbkx1anhila5yf.public.blob.vercel-storage.com",
        pathname: "/**",
      },
    ],
  },
}

export default nextConfig

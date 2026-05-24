import dns from "dns"

// Fix Node.js fetch failing to resolve IPv6 addresses for Supabase (UND_ERR_CONNECT_TIMEOUT)
dns.setDefaultResultOrder("ipv4first")

/** @type {import('next').NextConfig} */
const nextConfig = {
  distDir: process.env.NEXT_BUILD_DIR || ".next",
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig

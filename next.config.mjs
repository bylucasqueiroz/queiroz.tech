/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // 90 keeps the line art in post images crisp; 75 is the default for everything else.
  images: {
    qualities: [75, 90],
  },
}

export default nextConfig

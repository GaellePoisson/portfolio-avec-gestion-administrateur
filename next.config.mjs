/** @type {import('next').NextConfig} */
const nextConfig = {
  // Permet les images externes (pour les avatars/projets)
  images: {
    remotePatterns: [
      { hostname: 'images.unsplash.com' },
      { hostname: 'avatars.githubusercontent.com' },
    ],
  },
};

export default nextConfig;

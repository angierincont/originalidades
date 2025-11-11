/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export', // 👈 Esto reemplaza 'next export'
  images: {
    unoptimized: true, // Necesario para export estático
  },
};

export default nextConfig;

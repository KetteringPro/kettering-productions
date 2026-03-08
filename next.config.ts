import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  async redirects() {
    return [
      {
        source: '/scripts/:path*',
        destination: '/request-access',
        permanent: false,
      },
      {
        source: '/from-chaos-to-clarity',
        destination: '/itll-be-fine',
        permanent: true,
      },
    ]
  },
};

export default nextConfig;
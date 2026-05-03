import type { NextConfig } from "next";
import createNextIntlPlugin from 'next-intl/plugin';
import path from 'node:path'

const nextConfig: NextConfig = {
  turbopack: { root: path.resolve(__dirname) },
  serverExternalPackages: ["libsql", "@libsql/client", "@prisma/adapter-libsql"],
  allowedDevOrigins: ['192.168.1.12'],
};

const withNextIntl = createNextIntlPlugin();
export default withNextIntl(nextConfig);
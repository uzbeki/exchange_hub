import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Keep Prisma & nodemailer as real Node modules on the server (not bundled).
  serverExternalPackages: ["@prisma/client", "nodemailer"],
  images: {
    // Placeholder remote imagery during development; swap/remove once real photos land.
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
  },
};

export default withNextIntl(nextConfig);

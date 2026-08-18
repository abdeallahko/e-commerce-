import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      // أضف هنا نطاقات استضافة الصور الخاصة بك (Cloudinary, S3, UploadThing...)
      { protocol: "https", hostname: "**.cloudinary.com" },
    ],
  },
};

export default withNextIntl(nextConfig);

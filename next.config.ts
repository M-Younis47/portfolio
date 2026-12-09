import type { NextConfig } from "next";

// A static export, the same as thedevdesk.si: `npm run build` writes plain files to out/, which the server hosts as
// they are. trailingSlash makes /work/lukaki/ a folder with an index.html, so the server needs no rewrite rules.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;

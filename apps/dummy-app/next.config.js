/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // webpack: (config) => {
  //   config.resolve.alias["@/styles"] = path.join(__dirname, "styles");
  //   return config;
  // },
  transpilePackages: ["@qtc-repo/ui"],
};

module.exports = nextConfig;

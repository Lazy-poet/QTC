const execSync = require("child_process").execSync;

const lastCommitCommand = "git rev-parse HEAD";
/** @type {import('next').NextConfig} */
const {
  BugsnagSourceMapUploaderPlugin,
  BugsnagBuildReporterPlugin,
} = require("webpack-bugsnag-plugins");

const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  i18n: {
    locales: ["en"],
    defaultLocale: "en",
  },
  // assetPrefix: process.env.NODE_ENV === "development" ? "https://work-from-home-2.vercel.app" : 'https://ppi.claimingmadeeasy.com',
  publicRuntimeConfig: {
    site: {
      name: "Claiming Made Easy",
      url:
        process.env.NODE_ENV === "development"
          ? "https://work-from-home-2.vercel.app"
          : "https://ppi.claimingmadeeasy.com",
      title: "PPI Tax Review™ - Refund Tax Claim Platform",
      description: "PPI Tax Review™ is a trading style of Ortex Marketing Ltd",
      socialPreview: "/images/logo.png",
      domain: "ppitaxreview.co.uk",
    },
  },
  images: {
    domains: [
      "work-from-home-2.vercel.app",
      "claimingmadeeasy.com",
      "ppi.claimingmadeeasy.com",
    ],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "flowbite.s3.amazonaws.com",
        pathname: "/**",
      },
    ],
  },
  transpilePackages: ["pdfjs-dist"],
  productionBrowserSourceMaps: true,
  webpack(config, { buildId, isServer, webpack }) {
    console.log("webpack node env", process.env.NODE_ENV);
    config.plugins.push(
      new webpack.DefinePlugin({
        // Define the build id so that it can be accessed in the client when reporting errors
        "process.env.NEXT_BUILD_ID": JSON.stringify(buildId),
        "process.env.NEXT_IS_SERVER": JSON.stringify(isServer),
      })
    );

    // Upload source maps on production build
    if (process.env.NODE_ENV === "production") {
      console.log("Update bugsnag sourcemaps");
      config.plugins.push(
        new BugsnagBuildReporterPlugin(
          {
            apiKey: "2e8864db5e70f2fd27e9b539354a1270",
            appVersion: buildId,
            releaseStage: process.env.NODE_ENV,
          },
          { logLevel: "debug" }
        ),
        new BugsnagSourceMapUploaderPlugin({
          apiKey: "2e8864db5e70f2fd27e9b539354a1270",
          appVersion: buildId,
          overwrite: true,
          publicPath:
            process.env.NODE_ENV === "production"
              ? "https://ppitaxreview.co.uk/_next/"
              : "http://localhost:3000/_next/",
        })
      );
    }
    return config;
  },

  async generateBuildId() {
    return execSync(lastCommitCommand).toString().trim();
  },
};

module.exports = nextConfig;

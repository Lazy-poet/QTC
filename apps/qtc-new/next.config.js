const execSync = require("child_process").execSync;

const lastCommitCommand = "git rev-parse HEAD";
const withBundleAnalyzer = require('@next/bundle-analyzer')({
    enabled: process.env.ANALYZE === 'true',
})

const cspHeader = `
    default-src 'self';
    script-src 'self' 'unsafe-eval' 'unsafe-inline';
    style-src 'self' 'unsafe-inline';
    img-src 'self' blob: data:;
    font-src 'self';
    object-src 'none';
    base-uri 'self';
    form-action 'self';
    frame-ancestors 'none';
    upgrade-insecure-requests;`

const nextConfig = {
    reactStrictMode: true,
    swcMinify: true,
    transpilePackages: ["@qtc-repo/ui", "@qtc-repo/common"],
    i18n: {
        locales: ["en"],
        defaultLocale: "en",
    },
    // assetPrefix: process.env.NODE_ENV === "development" ? "https://work-from-home-2.vercel.app" : 'https://ppi.claimingmadeeasy.com',
    publicRuntimeConfig: {
        site: {
            name: "Quick Tax Claims Limited™",
            url:
                process.env.NODE_ENV === "development"
                    ? "http://localhost:3000"
                    : "https://quicktaxclaims.co.uk/",
            title: "Quick Tax Claims Limited™ - Refund Tax Claim Platform",
            description:
                "Quick Tax Claims Limited | Company Number: 14377745 | Address: International House, 61 Mosley Street, Manchester, M2 3HZ | info@quicktaxclaims.co.uk",
            socialPreview: "/images/favicon.png",
            domain: "https://quicktaxclaims.co.uk/",
        },
    },
    images: {
        domains: [
            "work-from-home-2.vercel.app",
            "claimingmadeeasy.com",
            "https://quicktaxclaims.co.uk/",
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
    webpack(config, {buildId, isServer, webpack, dev}) {
        config.plugins.push(
            new webpack.DefinePlugin({
                // Define the build id so that it can be accessed in the client when reporting errors
                "process.env.NEXT_BUILD_ID": JSON.stringify(buildId),
                "process.env.NEXT_IS_SERVER": JSON.stringify(isServer),
            })
        );

        // Upload source maps on production build
        if (!dev) {
            config.devtool = isServer ? false : "source-map";
            // console.log("Updating bugsnag sourcemaps");
            // config.plugins.push(
            //   new BugsnagBuildReporterPlugin(
            //     {
            //       apiKey: "857999de070c4fcaac40c4167de2aa54",
            //       appVersion: buildId,
            //       releaseStage: process.env.NODE_ENV,
            //     },
            //     { logLevel: "debug" }
            //   ),
            //   new BugsnagSourceMapUploaderPlugin({
            //     apiKey: "857999de070c4fcaac40c4167de2aa54",
            //     appVersion: buildId,
            //     overwrite: true,
            //     publicPath: !dev
            //       ? "https://https://quicktaxclaims.co.uk//_next/"
            //       : "http://localhost:3000/_next/",
            //   })
            // );
            if (!isServer) {
                // Enable optimization only for production client bundles
                config.optimization.splitChunks = {
                    chunks: "all",
                    name: "common",
                };
            }
        }
        return config;
    },

    async generateBuildId() {
        return execSync(lastCommitCommand).toString().trim();
    },
    async headers() {
        return [
            {
                source: '/(.*)',
                headers: [
                    {
                        key: 'Content-Security-Policy',
                        value: cspHeader.replace(/\n/g, ''),
                    },
                ],
            },
        ]
    },
};

module.exports = withBundleAnalyzer(nextConfig);

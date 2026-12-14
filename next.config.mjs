import { existsSync } from "node:fs";

const hasWebfonts = ["Regular", "Bold"].every(weight =>
    existsSync(`public/fonts/GT-America-Standard-${weight}.woff2`)
);

/** @type {import('next').NextConfig} */
const nextConfig = {
    devIndicators: false,
    env: { HAS_GT_AMERICA: String(hasWebfonts) },
    async redirects() {
        return [
            { source: '/services/ai-integration', destination: '/services/whatsapp-automation', permanent: true },
            { source: '/services/social-media-marketing', destination: '/services', permanent: true },
            { source: '/services/3d-modelling', destination: '/services', permanent: true },
            { source: '/pricing', destination: '/contact', permanent: true },
            { source: '/onboarding/:path*', destination: '/contact', permanent: true },
            { source: '/work', destination: '/our-work', permanent: true },
            { source: '/work/:slug', destination: '/our-work/:slug', permanent: true },
        ];
    },
    images: {
        formats: ["image/avif", "image/webp"],
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'images.unsplash.com',
            },
        ],
    },
};

export default nextConfig;

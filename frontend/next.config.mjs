/** @type {import('next').NextConfig} */
const nextConfig = {

    async headers() {
        return [
            {
                source: '/animations/:file*',
                headers: [
                    {
                        key: 'Cache-Control',
                        value: 'public, max-age=31536000, immutable',
                    },
                    {
                        key: 'Content-Type',
                        value: 'application/lottie+json',
                    },
                ],
            },
        ];
    },
    images: {
        domains: ['quickbzar.com'],
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'quickbzar.com',
                pathname: '/**',
            },
        ],
        formats: ['image/avif', 'image/webp'],
    },
};

export default nextConfig;

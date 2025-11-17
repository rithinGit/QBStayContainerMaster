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
        // ✅ Add your image domains here
        domains: ['quickbzar.com'],
        formats: ['image/avif', 'image/webp'], // serve modern formats automatically
    },
};

export default nextConfig;

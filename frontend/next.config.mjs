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
    // images: {
    //     remotePatterns: [
    //         {
    //             protocol: 'https',
    //             hostname: 'quickbzar.com',
    //             port: '',
    //             pathname: '/**',   // or '/home_slider/**' if you want strict control
    //         },
    //     ],
    //     formats: ['image/avif', 'image/webp'],
    // },
    // images: {
    //     remotePatterns: [
    //         {
    //         protocol: "https",
    //         hostname: "quickbzar.com",
    //         pathname: "/images/**",
    //         },
    //     ],
    // },
};

export default nextConfig;

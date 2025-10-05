import FontAdjuster from '@/utils/fontAdjesterClientWindows';
import './globals.css';
import '@/styles/GlobalIncludeStyles.css';
import { Poppins } from 'next/font/google';

const poppins = Poppins({
    subsets: ['latin'],
    weight: ['100', '200', '300', '400', '500', '600', '700'], // pick the weights you need
    variable: '--font-poppins',   // use as CSS variable
});

export const metadata = {
    title: {
        default: 'QuickBzar',
        template: '%s | QuickBzar',
    },
    description: 'Discover the best deals and listings in your area with QuickBzar.',
    // Optional: Add this for app linking support
    appLinks: {
        ios: {
            app_name: 'QuickBzar iOS',
            app_store_id: '1234567890', // replace with your actual App Store ID
            url: `quickbzar://details/`,
        },
        android: {
            app_name: 'QuickBzar Android',
            package: 'com.quickbzar.android', // replace with your package name
            url: `quickbzar://details/`,
        },
        web: {
            url: `https://yourdomain.com/details`,
            should_fallback: true,
        },
    },
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <head>
                {/* <meta name="theme-color" content="#f93f6c" /> */}
                <link rel="apple-touch-icon" sizes="180x180" href="/images/favicon/apple-touch-icon.png" />
                <link rel="icon" type="image/png" sizes="32x32" href="/images/favicon/favicon-32x32.png" />
                <link rel="icon" type="image/png" sizes="16x16" href="/images/favicon/favicon-16x16.png" />
                <link rel="manifest" href="/images/favicon/site.webmanifest" />
            </head>
            <body className={`${poppins.className}`}>
                <FontAdjuster />
                <main className="">{children}</main>
            </body>
        </html>
    );
}

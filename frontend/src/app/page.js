import GlobalHeader from '@/components/Header/GlobalHeader';
import HomeSliderContent from '@/components/Home/HomeSliderContent';
import HomePageLocations from '@/components/Home/HomePageLocations';
import HomePageIconic from '@/components/Home/HomePageIconic';
import HomePageCategory from '@/components/Home/HomePageCategory';
import HomePageAdListing from '@/components/Home/HomePageAdListing';
import HomePageAppAd from '@/components/Home/HomePageAppAd';
import GlobalFooter from '@/components/Footer/GlobalFooter';
import { getHomePageDataItems } from '@/api/apiServices';
import CommonNotFoundError from '@/components/InfoAndError/CommonNotFoundError';
import '@/styles/CommonStyleAdHere.css';

// export const metadata = {
//     title: 'Home',
//     description: 'Welcome to QuickBzar - your trusted source for local listings and deals.',
//     keywords: ['QuickBzar', 'home', 'marketplace', 'local deals', 'buy sell'],
// };

// 🚫 Disable all static caching — force API fetch every request
export const dynamic = 'force-dynamic';
export const revalidate = 0;

////Cached fetch function
const getHomeData = async () => {
    return await getHomePageDataItems({ deviceType: 1 });
};
////

////Generate metadata using the cached function
export async function generateMetadata({ params }) {
    ////
    //const { data } = await getHomeData();
    ////
    return {
        title: 'Hotel Resort Booking | QBStay',
        description: 'Explore this property on QBStay',
        openGraph: {
            title: 'Hotel Resort Booking | QBStay', // Facebook uses this
            description: 'Explore this property on QBStay',
            url: 'https://yourdomain.com/details',
            siteName: 'QbStay',
            images: [
                {
                    url: 'https://yourdomain.com/images/og-image.jpg',
                    width: 800,
                    height: 600,
                    alt: 'QuickBzar Preview Image',
                },
            ],
            locale: 'en_IN',
            type: 'website',
        },
        // Optional: for Twitter
        // twitter: {
        //     card: 'summary_large_image',
        //     title: 'Default Title',
        //     description: 'Default description for Twitter share',
        //     images: ['https://yourdomain.com/images/og-image.jpg'],
        //     site: '@quickbzar',
        // },
        // Optional: Add this for app linking support
        // appLinks: {
        //     ios: {
        //         app_name: 'QuickBzar iOS',
        //         app_store_id: '1234567890', // replace with your actual App Store ID
        //         url: `quickbzar://details/${params.seoUrl}`,
        //     },
        //     android: {
        //         app_name: 'QuickBzar Android',
        //         package: 'com.quickbzar.android', // replace with your package name
        //         url: `quickbzar://details/${params.seoUrl}`,
        //     },
        //     web: {
        //         url: `https://yourdomain.com/details/${params.seoUrl}`,
        //         should_fallback: true,
        //     },
        // },
    };
    ////
}
////

export default async function HomePage() {
    ////
    let data = null;
    let error = null;
    ////Network call for home
    try {
        const response = await getHomeData();
        data = response.data;
        error = response.error;
    } catch (err) {
        error = err;
    }
    ////
    return (
        <>
            <div className='flex flex-row justify-center'>
                <div className='lg:w-[1240] md:w-[768] w-full'>
                    <GlobalHeader viewType={2}/>
                    {/* <HomePageHeading/>
                    <HomePageTabSelect/>
                    <HomeSearchManage viewType={1}/> */}
                    {/* Success Handling - Data is available */}
                    {data && data?.success && data?.data && (
                        <>
                            <HomeSliderContent
                                sliderContent={data?.data?.slider_data || []}
                            />
                            <HomePageCategory 
                                subCategoryList={data?.data?.sub_category || []}
                            />
                            <HomePageLocations 
                                locationList={data?.data?.trending_location || []}
                            />
                            <HomePageIconic 
                                iconicLocations={data?.data?.iconic_location || []}
                            />
                            <HomePageAdListing 
                                adListingData={data?.data?.qb_stay_ads || []}
                            />
                            <HomePageAppAd/>
                        </>
                    )}
                    {/* Need error */}
                    {error && (
                        <CommonNotFoundError/>
                    )}
                </div>
            </div>
            <GlobalFooter/>
        </>
    );
}

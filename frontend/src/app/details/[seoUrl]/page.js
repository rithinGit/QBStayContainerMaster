import GlobalHeader from '@/components/Header/GlobalHeader';
import GlobalFooter from '@/components/Footer/GlobalFooter';
import { getDetailPageDataForAd } from '@/api/apiServices';
import DetailPageMasterHolder from '@/components/Details/DetailPageMasterHolder';
import CommonNotFoundError from '@/components/InfoAndError/CommonNotFoundError';
import { extractAdIdFromUrl } from '@/helpers/extractAdIdFromUrl';
import { cache } from 'react';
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
const getAdData = async (adId) => {
    return await getDetailPageDataForAd({ adUniqueId: adId });
};
////

//// ✅ Cached version for metadata only
const getAdDataCached = cache(async (adId) => {
    return await getDetailPageDataForAd({ adUniqueId: adId });
});

////Generate metadata using the cached function
export async function generateMetadata({ params }) {
    ////Seo url
    const { seoUrl } = await params;
    let theAdIdGet = extractAdIdFromUrl(seoUrl);
    ////
    const { data } = await getAdDataCached(theAdIdGet);
    ////seo_data_title
    const titleFromApi = data?.data?.ad_details_hold_main_data?.seo_data_meta_title;
    const descFromApi = data?.data?.ad_details_hold_main_data?.seo_data_meta_descr;
    const thePlaceName = data?.data?.ad_details_hold_main_data?.ad_details_page_ad_product_place;
    const theSubCategoryName = data?.data?.ad_details_hold_main_data?.ad_sub_category_name;
    ////
    // return {
    //     title: titleFromApi ? titleFromApi : 'Hotel Resort Booking | QBStay',
    //     description: descFromApi ? descFromApi : 'Explore this property on QBStay',
    //     keywords: ['QBStay', 'property',thePlaceName,theSubCategoryName],
    // };
    return {
        title: titleFromApi ? titleFromApi : 'Hotel Resort Booking | QBStay',
        description: descFromApi ? descFromApi : 'Explore this property on QBStay',
        openGraph: {
            title: titleFromApi ? titleFromApi : 'Hotel Resort Booking | QBStay', // Facebook uses this
            description: data?.data?.ad_details_hold_main_data?.seo_data_meta_descr,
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

export default async function DetailPage({ params , searchParams }) {
    ////Global url
    const globalSiteUrl = process.env.SITE_GLOBAL_URL;
    ////Seo url
    const { seoUrl } = await params;
    let theAdIdGet = extractAdIdFromUrl(seoUrl);
    ////
    let data = null;
    let error = null;
    ////Network call for home
    if(theAdIdGet && theAdIdGet.length > 0){
        //Get from detail page items
        const response = await getAdData(theAdIdGet);
        data = response.data;
        error = response.error;
        ////   
    }
    ////
    return (
        <>
            <div className='md:pb-[0] pb-[85]'>
                <div className='flex flex-row justify-center'>
                    <div className='lg:w-[1240] md:w-[768] w-full'>
                        <GlobalHeader viewType={2}/>
                        {/* Success Handling - Data is available */}
                        {data && data?.success && data?.data && (
                            <DetailPageMasterHolder 
                                detailPageData={data?.data}
                                globalSiteUrl={globalSiteUrl}
                            />
                        )}
                        {/* Handle error */}
                        {(data && data?.success == true && data?.data == null) && (
                            <CommonNotFoundError/>
                        )}
                        {/* Need error */}
                        {error && (
                            <CommonNotFoundError/>
                        )}
                        {/*  */}
                    </div>
                </div>
                <GlobalFooter/>
            </div>
        </>
    );
}
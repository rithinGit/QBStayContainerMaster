import GlobalFooter from "@/components/Footer/GlobalFooter";
import GlobalHeader from "@/components/Header/GlobalHeader";
import '@/styles/DetailPageExtraInclude.css';
import '@/styles/BookinPageInputStyles.css';
import { extractAdIdFromUrl } from "@/helpers/extractAdIdFromUrl";
import { cache } from "react";
import { getDetailPageDataForAd } from "@/api/apiServices";
import ReservePageMasterHolder from "@/components/Reserve/ReservePageMasterHolder";
import CommonNotFoundError from "@/components/InfoAndError/CommonNotFoundError";
import { theReserveSelectionData } from "@/helpers/theReserveSelectionData";

////Cached fetch function
const getAdData = cache(async (adId,reserveSelection) => {
    return await getDetailPageDataForAd({ adUniqueId: adId,reserve : reserveSelection });
});
////

////Generate metadata using the cached function
export async function generateMetadata({ params }) {
    ////Seo url
    const { seoUrl } = await params;
    let theAdIdGet = extractAdIdFromUrl(seoUrl);
    ////
    const { data } = await getAdData(theAdIdGet);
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

export default async function BookingPage({ params , searchParams }) {
    ////Global url
    const globalSiteUrl = process.env.SITE_GLOBAL_URL;
    ////Seo url
    const { seoUrl } = await params;
    let theAdIdGet = extractAdIdFromUrl(seoUrl);
    /////
    let selection = await searchParams;
    let reserveSelection = theReserveSelectionData(selection);
    ////
    let data = null;
    let error = null;
    ////Network call for home
    if(theAdIdGet && theAdIdGet.length > 0 && reserveSelection){
        //Get from detail page items
        const response = await getAdData(theAdIdGet,reserveSelection);
        data = response.data;
        error = response.error;
        ////
        if(
            data && data?.success == true && 
            data?.data && data?.data?.ad_details_reserve_data && 
            Object.keys(data?.data?.ad_details_reserve_data).length > 0 && 
            data?.data?.ad_details_reserve_data?.singleDayPrice > 0
        ){}else{
            error = true;
        }
        ////   
    }else{
        error = true;
    }
    ////
    return (
        <>
            <div className='flex flex-row justify-center'>
                <div className='lg:w-[1240] md:w-[768] w-full'>
                    <GlobalHeader viewType={2}/>
                    {/* Success Handling - Data is available */}
                    {data && data?.success && data?.data && (
                        <ReservePageMasterHolder 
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
        </>
    );
}
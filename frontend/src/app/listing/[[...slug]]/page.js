import GlobalFooter from "@/components/Footer/GlobalFooter";
import GlobalHeader from "@/components/Header/GlobalHeader";
import ListingMainAdListings from "@/components/Listing/ListingMainAdListings";
import ListingMasterFilterHolder from "@/components/Listing/ListingMasterFilterHolder";
import { extractLocationCategory } from "@/helpers/extractListingParamterUrl";

// export const metadata = {
//     title: 'Listings',
//     description: 'Browse listings posted by users in your local area on QuickBzar.',
//     keywords: ['QuickBzar', 'listings', 'marketplace', 'classified ads'],
// };

// 🚫 Disable all static caching — force API fetch every request
export const dynamic = 'force-dynamic';
export const revalidate = 0;


////Cached fetch function
const getSelectedParameter = async (theParams) => {
    console.log("Fetching data for params:", theParams);
    //return await getDetailPageDataForAd({ adUniqueId: adId });
};
////

//export default function ListingPage() {
export default async function ListingPage({ params }) {
    ////Global url
    const globalSiteUrl = process.env.SITE_GLOBAL_URL;
    ////Seo url
    const { slug } = await params || {};
    let getTheParms = extractLocationCategory(slug);
    ////
    if(getTheParms !== null){
        ////
        const response = await getSelectedParameter(getTheParms);
        ////
    }
    ////
    return (
        <>
            <div className='flex flex-row justify-center'>
                <div className='lg:w-[1240] md:w-[768] w-full'>
                    <GlobalHeader viewType={2}/>
                    <div className="w-full flex flex-row gap-[35] px-[10] md:px-[20]">
                        <div className="mt-[71px] w-[300] hidden md:block">
                            <ListingMasterFilterHolder/>
                        </div>
                        <div className="mt-[15] md:mt-[63px] w-full md:w-[880]">
                            <ListingMainAdListings/>
                        </div>
                        {/*  */}
                    </div>
                </div>
            </div>
            <GlobalFooter/>
        </>
    );
}
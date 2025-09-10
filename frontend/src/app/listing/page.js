import GlobalFooter from "@/components/Footer/GlobalFooter";
import GlobalHeader from "@/components/Header/GlobalHeader";
import ListingMainAdListings from "@/components/Listing/ListingMainAdListings";
import ListingMasterFilterHolder from "@/components/Listing/ListingMasterFilterHolder";

export const metadata = {
    title: 'Listings',
    description: 'Browse listings posted by users in your local area on QuickBzar.',
    keywords: ['QuickBzar', 'listings', 'marketplace', 'classified ads'],
};

export default function ListingPage() {
    return (
        <>
            <div className='flex flex-row justify-center'>
                <div className='lg:w-[1240] md:w-[768] w-full'>
                    <GlobalHeader viewType={2}/>
                    <div className="w-full flex flex-row px-[20] gap-[35]">
                        <div className="mt-[71px] w-[300]">
                            <ListingMasterFilterHolder/>
                        </div>
                        <div className="mt-[63px] w-[880]">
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
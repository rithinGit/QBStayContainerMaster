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
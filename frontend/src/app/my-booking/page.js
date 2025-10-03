import BookingListMaster from "@/components/Bookings/BookingListMaster";
import GlobalFooter from "@/components/Footer/GlobalFooter";
import GlobalHeader from "@/components/Header/GlobalHeader";
import ProtectedRoute from "@/helpers/authRouteProtector";

// export const metadata = {
//     title: 'Listings',
//     description: 'Browse listings posted by users in your local area on QuickBzar.',
//     keywords: ['QuickBzar', 'listings', 'marketplace', 'classified ads'],
// };

export default function ListingPage() {
    return (
        <>
            <div className='flex flex-row justify-center'>
                <div className='lg:w-[1240] md:w-[768] w-full'>
                    <GlobalHeader viewType={2}/>
                    <ProtectedRoute>
                        <div className="w-full flex flex-row gap-[35]">
                            <div className="md:mt-[63px] mt-[25px] md:w-[1240] w-full">
                                <BookingListMaster/>
                            </div>
                        </div>
                    </ProtectedRoute>
                </div>
            </div>
            <GlobalFooter/>
        </>
    );
}
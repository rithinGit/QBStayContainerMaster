'use client';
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
            <ProtectedRoute>
                <div className='flex flex-row justify-center'>
                    <div className='lg:w-[1240] md:w-[768]'>
                        <GlobalHeader viewType={2}/>
                        <div className="w-full flex flex-row gap-[35]">
                            <div className="mt-[63px] w-[1240]">
                                <BookingListMaster/>
                            </div>
                        </div>
                    </div>
                </div>
                <GlobalFooter/>
            </ProtectedRoute>
        </>
    );
}
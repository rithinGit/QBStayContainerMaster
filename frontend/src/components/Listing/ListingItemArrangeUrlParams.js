'use client';
import { useAtom } from "jotai";
import { useEffect } from "react";
import { usePathname } from 'next/navigation';
import { currentUserSelectionFilterAtom } from "@/dataSets/currentUserSelectionFilterAtom";
import { locationFilterAtom } from "@/dataSets/currentUserSelectionLocationFiltorAtom";


export default function ListingItemArrangeUrlParams({ theFormatedParams }) {
    ////
    const pathname = usePathname();
    ////
    const [_, setCurrentUserSelectedFilter] = useAtom(currentUserSelectionFilterAtom);
    const [__, setCurrentSelectedLocation] = useAtom(locationFilterAtom);
    ////
    useEffect(() => {
        // ✅ Run only once after hydration
        if (!theFormatedParams) return;
        ////
        const timer = setTimeout(() => {
            ////
            const lowerPath = pathname.toLowerCase();
            const hasLocationOrCategory =
                lowerPath.includes('/location') ||
                lowerPath.includes('/category') ||
                // optional: handle dynamic URLs like /listing/kannur or /listing/resort
                (lowerPath.split('/').filter(Boolean).length > 1);
            ////
            if(hasLocationOrCategory){
                ////
                if (theFormatedParams?.categoryData) {
                    setCurrentUserSelectedFilter(theFormatedParams.categoryData);
                }
                ///
                if (theFormatedParams?.locationData) {
                    setCurrentSelectedLocation(theFormatedParams.locationData);
                }
                ////
                if (lowerPath !== '/listing' && lowerPath.startsWith('/listing')) {
                    ////Replace route without reloading
                    window.history.replaceState(null, '', '/listing');
                }
                ////
            }
            ////
        }, 1000); // Slight delay to prevent double calls
        return () => clearTimeout(timer);
        ////
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []); // 👈 empty dependency array ensures this runs once
    ////
    return null;
}
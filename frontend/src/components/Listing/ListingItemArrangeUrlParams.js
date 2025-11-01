'use client';
import { useAtom } from "jotai";
import { use, useEffect, useState } from "react";
import { usePathname } from 'next/navigation';
import { currentUserSelectionFilterAtom } from "@/dataSets/currentUserSelectionFilterAtom";
import { locationFilterAtom } from "@/dataSets/currentUserSelectionLocationFiltorAtom";


export default function ListingItemArrangeUrlParams({ theFormatedParams }) {
    ////
    const pathname = usePathname();
    ////
    const [currentUserSelectedFilter, setCurrentUserSelectedFilter] = useAtom(currentUserSelectionFilterAtom);
    const [currentSelectedLocation, setCurrentSelectedLocation] = useAtom(locationFilterAtom);
    const [numberOfChanges, setNumberOfChanges] = useState(0);
    const [hasSeoUrlIncorporated, setHasSeoUrlIncorporated] = useState(false);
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
                    //window.history.replaceState(null, '', '/listing');
                    setHasSeoUrlIncorporated(true);
                }
                ////
                setNumberOfChanges(prev => prev + 1);
                ////
            }
            ////
        }, 1000); // Slight delay to prevent double calls
        return () => clearTimeout(timer);
        ////
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []); // 👈 empty dependency array ensures this runs once
    ////
    useEffect(() => {
        ////
        if (!hasSeoUrlIncorporated) return;
        setNumberOfChanges(prev => prev + 1);
        // Once states are synced, replace the URL
        if (numberOfChanges > 1) {
            window.history.replaceState(null, '', '/listing');
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [currentUserSelectedFilter, currentSelectedLocation]);
    ////
    return null;
}
'use client';
import { useEffect, useState } from "react";
import { useRouter } from 'next/navigation';
import { getPreviousPage } from "@/helpers/thePreviousPageManager";
import { ArrowLongLeftIcon } from "@heroicons/react/24/outline";
import DetailPageMakeItemLove from "./DetailPageMakeItemLove";
import DetailPageShareLink from "./DetailPageShareLink";

export default function DetailPageHeader({detailPageData,globalSiteUrl,fromWhere}) {
    ////
    const router = useRouter();
    ////
    const [previousPageData, setPreviousPageData] = useState(null);
    ////
    const getThePreviousPageDataHere = async (params) => {
        ////
        const prevPageData = getPreviousPage(fromWhere);
        setPreviousPageData(prevPageData);
        ////
    };
    ////
    const goToThePreviousLocationHere = (location) => {
        ////
        if(location) {
            ////
            router.push(location);
            ////
        }
        ////
    };
    ////
    useEffect(() => {
        ////
        getThePreviousPageDataHere();
        ////
    },[]);
    ////
    return (
        <>
            <div className='flex flex-row h-[30] md:mt-[45] mt-[25] md:px-[20] px-[10] items-center justify-between'>
                <div className='flex flex-row items-center'>
                    {previousPageData && (
                        <>
                            <div 
                                onClick={() => goToThePreviousLocationHere(previousPageData?.location)}
                                className='cursor-pointer'
                            >
                                <ArrowLongLeftIcon className="w-[25] h-[25] text-gray-400 hover:text-[#e62252]" />
                            </div>
                            <div className='pl-[15]'>
                                <span 
                                    onClick={() => goToThePreviousLocationHere(previousPageData?.location)}
                                    className='md:font-normal font-medium text-sm text-gray-500 cursor-pointer hover:text-[#e62252]'
                                >
                                    {previousPageData?.route}
                                </span>
                            </div>
                        </>
                    )}
                    <div className='px-[15]'>
                        <div className='w-[6] h-[6] rounded-full bg-gray-200 mt-[2]'></div>
                    </div>
                    <div className='pl-[0]'>
                        <span className='md:font-normal font-medium text-sm text-black'>
                            {fromWhere == 1 ? 'Details' : 'Reserve'}
                        </span>
                    </div>
                </div>
                <div className='flex flex-row'>
                    <DetailPageMakeItemLove />
                    <DetailPageShareLink 
                        detailPageData={detailPageData}
                        globalSiteUrl={globalSiteUrl}
                    />
                </div>
            </div>
        </>
    );
}
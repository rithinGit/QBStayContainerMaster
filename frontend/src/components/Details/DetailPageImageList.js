'use client';
import { Squares2X2Icon } from "@heroicons/react/24/outline";
import { useEffect, useState } from "react";
import DetailPageImageGallery from "./DetailPageImageGallery";

export default function DetailPageImageList({detailPageData,globalSiteUrl}) {
    ////
    const [theAdCompleteImages, setTheAdCompleteImages] = useState([]);
    const [engageImageGallery, setEngageImageGallery] = useState(false);
    ////
    const returnTheImageCompleteUrlHere = (position) => {
        ////
        if (
            Array.isArray(theAdCompleteImages) &&
            theAdCompleteImages[position] &&
            theAdCompleteImages[position].image_full_location
        ) {
            return globalSiteUrl + '/' + theAdCompleteImages[position].image_full_location;
        }
        return ''; // or a default image URL
        ////
    }
    ////
    const imageGalleryEngaged = (state) => {
        ////
        if(state){
            setEngageImageGallery(true);
        }else{
            setEngageImageGallery(false);
        }
        ////
    };
    ////
    useEffect(() => {
        ////
        if(
            detailPageData?.ad_details_hold_image_data && 
            Array.isArray(detailPageData?.ad_details_hold_image_data) && 
            detailPageData?.ad_details_hold_image_data.length > 0
        ){
            setTheAdCompleteImages(detailPageData?.ad_details_hold_image_data);
        }
        ////
    }, [detailPageData]);
    ////
    return (
        <>
            {Array.isArray(theAdCompleteImages) && theAdCompleteImages.length > 4 && (
                <div className='flex flex-row mt-[30] md:px-[20] px-[10] gap-x-[4]'>
                    <div 
                        onClick={() => imageGalleryEngaged(true)}
                        className='w-[60%] md:w-[600] h-[257] md:h-[405] border border-gray-200 bg-gray-100 rounded-l-xl relative cursor-pointer'
                    >
                        <img
                            className="w-full h-full rounded-l-xl object-cover"
                            src={returnTheImageCompleteUrlHere(0)}
                            alt="Hotel Image"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-black/10 to-transparent h-full rounded-l-xl" />
                    </div>
                    <div className='w-[300] h-[400] hidden md:flex flex-col gap-y-[5]'>
                        <div
                            onClick={() => imageGalleryEngaged(true)} 
                            className='w-[300] h-[200] border border-gray-200 bg-gray-100 relative cursor-pointer'
                        >
                            <img
                                className="w-full h-[200] object-cover"
                                src={returnTheImageCompleteUrlHere(1)}
                                alt="Hotel Image"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-black/10 to-transparent h-[200]" />
                        </div>
                        <div 
                            onClick={() => imageGalleryEngaged(true)}
                            className='w-[300] h-[200] border border-gray-200 bg-gray-100 relative cursor-pointer'
                        >
                            <img
                                className="w-full h-[200] object-cover"
                                src={returnTheImageCompleteUrlHere(2)}
                                alt="Hotel Image"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-black/10 to-transparent h-[200]" />
                        </div>
                    </div>
                    <div className='w-[50%] md:w-[300] md:h-[400] h-[250] flex flex-col gap-y-[5]'>
                        <div 
                            onClick={() => imageGalleryEngaged(true)}
                            className='w-full md:w-[300] md:h-[200] h-[125] border border-gray-200 bg-gray-100 rounded-tr-xl relative cursor-pointer'
                        >
                            <img
                                className="w-full md:h-[200] h-[125] rounded-tr-xl object-cover"
                                src={returnTheImageCompleteUrlHere(3)}
                                alt="Hotel Image"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-black/10 to-transparent md:h-[200] h-[125] rounded-tr-xl" />
                        </div>
                        <div 
                            onClick={() => imageGalleryEngaged(true)}
                            className='w-full md:w-[300] md:h-[200] h-[125] border border-gray-200 bg-gray-100 rounded-br-xl relative cursor-pointer'
                        >
                            <img
                                className="w-full md:h-[200] h-[125] rounded-br-xl object-cover"
                                src={returnTheImageCompleteUrlHere(4)}
                                alt="Hotel Image"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-black/10 to-transparent md:h-[200] h-[125] rounded-br-xl" />
                            <div 
                                onClick={() => imageGalleryEngaged(true)}
                                className="absolute px-[15] h-[32] bg-white bottom-[10] right-[10] rounded-sm shadow-lg hidden md:flex flex-row justify-center 
                                hover:bg-[#e62252] hover:border-[#e62252] group transition-transform duration-300 ease-in-out hover:scale-105 hover:shadow-lg cursor-pointer"
                            >
                                <Squares2X2Icon className="w-[16] h-[16] text-black mt-[7] group-hover:text-white" />
                                <span className="text-black font-normal text-[14px] ml-[6] mt-[6] group-hover:text-white">
                                    See all photos 
                                        <span className="font-light text-gray-400 text-[12px] group-hover:text-white"> ( </span>
                                        {theAdCompleteImages.length}
                                        <span className="font-light text-gray-400 text-[12px] group-hover:text-white"> )</span>
                                </span>
                            </div>
                            <div 
                                onClick={() => imageGalleryEngaged(true)}
                                className="flex md:hidden absolute w-full h-full top-0 left-0 rounded-br-xl bg-black/40 hover:bg-black/20 "
                            >
                                <div className="flex flex-col justify-center items-center w-full h-full">
                                    <span className="font-medium text-[20px] text-white">
                                        {theAdCompleteImages.length}+
                                    </span>
                                    <span className="font-medium text-[15px] text-white">
                                        Photos
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
            {Array.isArray(theAdCompleteImages) && theAdCompleteImages.length == 1 && (
                <div className='flex flex-row mt-[30] md:px-[20] px-[10] gap-x-[5]'>
                    <div className='w-full md:h-[405] h-[250] border border-gray-200 bg-gray-100 rounded-xl relative'>
                        <img
                            className="w-full h-full rounded-xl object-cover"
                            src={returnTheImageCompleteUrlHere(0)}
                            alt="Hotel Image"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-black/10 to-transparent h-full rounded-xl" />
                    </div>
                </div>
            )}
            {Array.isArray(theAdCompleteImages) && theAdCompleteImages.length == 2 && (
                <div className='flex flex-row mt-[30] md:px-[20] px-[10] gap-x-[4]'>
                    <div 
                        onClick={() => imageGalleryEngaged(true)}
                        className='md:w-[600] w-[50%] md:h-[405] h-[250] border border-gray-200 bg-gray-100 rounded-l-xl relative cursor-pointer'
                    >
                        <img
                            className="w-full h-full rounded-l-xl object-cover"
                            src={returnTheImageCompleteUrlHere(0)}
                            alt="Hotel Image"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-black/10 to-transparent h-full rounded-l-xl" />
                    </div>
                    <div className='md:w-[600] w-[50%] md:h-[405] h-[250] flex flex-col gap-y-[5]'>
                        <div
                            onClick={() => imageGalleryEngaged(true)} 
                            className='w-full h-[405] border border-gray-200 bg-gray-100 relative cursor-pointer rounded-r-xl'
                        >
                            <img
                                className="w-full h-full object-cover rounded-r-xl"
                                src={returnTheImageCompleteUrlHere(1)}
                                alt="Hotel Image"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-black/10 to-transparent h-full rounded-r-xl" />
                        </div>
                    </div>
                </div>
            )}
            {Array.isArray(theAdCompleteImages) && theAdCompleteImages.length == 3 && (
                <div className='flex flex-row mt-[30] md:px-[20] px-[10] gap-x-[4]'>
                    <div 
                        onClick={() => imageGalleryEngaged(true)}
                        className='w-[50%] md:w-[600] md:h-[405] h-[205] border border-gray-200 bg-gray-100 rounded-l-xl relative cursor-pointer'
                    >
                        <img
                            className="w-full h-full rounded-l-xl object-cover"
                            src={returnTheImageCompleteUrlHere(0)}
                            alt="Hotel Image"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-black/10 to-transparent h-full rounded-l-xl" />
                    </div>
                    <div className='w-[50%] md:w-[600] md:h-[400] h-[205] flex flex-col gap-y-[5]'>
                        <div
                            onClick={() => imageGalleryEngaged(true)} 
                            className='md:w-[600] w-full md:h-[200] h-[100] border border-gray-200 bg-gray-100 relative cursor-pointer rounded-tr-xl'
                        >
                            <img
                                className="w-full h-full object-cover rounded-tr-xl"
                                src={returnTheImageCompleteUrlHere(1)}
                                alt="Hotel Image"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-black/10 to-transparent h-full rounded-tr-xl" />
                        </div>
                        <div 
                            onClick={() => imageGalleryEngaged(true)}
                            className='md:w-[600] w-full md:h-[200] h-[100] border border-gray-200 bg-gray-100 relative cursor-pointer rounded-br-xl'
                        >
                            <img
                                className="w-full h-full object-cover rounded-br-xl"
                                src={returnTheImageCompleteUrlHere(2)}
                                alt="Hotel Image"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-black/10 to-transparent h-full rounded-br-xl" />
                        </div>
                    </div>
                </div>
            )}
            {Array.isArray(theAdCompleteImages) && theAdCompleteImages.length == 4 && (
                <div className='flex flex-row mt-[30] md:px-[20] px-[10] gap-x-[4]'>
                    <div 
                        onClick={() => imageGalleryEngaged(true)}
                        className='w-[50%] md:w-[600] md:h-[405] h-[257] border border-gray-200 bg-gray-100 rounded-l-xl relative cursor-pointer'
                    >
                        <img
                            className="w-full h-full rounded-l-xl object-cover"
                            src={returnTheImageCompleteUrlHere(0)}
                            alt="Hotel Image"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-black/10 to-transparent h-full rounded-l-xl" />
                    </div>
                    <div className='w-[50%] md:w-[300] md:h-[405] h-[255] flex flex-col gap-y-[3]'>
                        <div
                            onClick={() => imageGalleryEngaged(true)} 
                            className='w-full md:w-[300] md:h-[201] h-[127] border border-gray-200 bg-gray-100 relative cursor-pointer rounded-tr-xl md:rounded-none'
                        >
                            <img
                                className="w-full h-full object-cover rounded-tr-xl md:rounded-none"
                                src={returnTheImageCompleteUrlHere(1)}
                                alt="Hotel Image"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-black/10 to-transparent h-full rounded-tr-xl md:rounded-none" />
                        </div>
                        <div 
                            onClick={() => imageGalleryEngaged(true)}
                            className='w-full md:w-[300] md:h-[201] h-[127] border border-gray-200 bg-gray-100 relative cursor-pointer rounded-br-xl md:rounded-none'
                        >
                            <img
                                className="w-full h-full object-cover rounded-br-xl md:rounded-none"
                                src={returnTheImageCompleteUrlHere(2)}
                                alt="Hotel Image"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-black/10 to-transparent h-full rounded-br-xl md:rounded-none" />
                            <div 
                                onClick={() => imageGalleryEngaged(true)}
                                className="flex md:hidden absolute w-full h-full top-0 left-0 rounded-br-xl bg-black/40 hover:bg-black/20 "
                            >
                                <div className="flex flex-col justify-center items-center w-full h-full">
                                    <span className="font-medium text-[20px] text-white">
                                        {theAdCompleteImages.length}+
                                    </span>
                                    <span className="font-medium text-[15px] text-white">
                                        Photos
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className='hidden md:flex w-[300] h-[405] h-[205] flex-col gap-y-[5]'>
                        <div 
                            onClick={() => imageGalleryEngaged(true)}
                            className='w-full w-[300] h-full border border-gray-200 bg-gray-100 rounded-r-xl relative cursor-pointer'
                        >
                            <img
                                className="w-full h-full rounded-r-xl object-cover"
                                src={returnTheImageCompleteUrlHere(3)}
                                alt="Hotel Image"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-black/10 to-transparent h-full rounded-r-xl" />
                        </div>
                    </div>
                </div>
            )}
            {engageImageGallery && (
                <DetailPageImageGallery 
                    theAdCompleteImages={theAdCompleteImages}
                    globalSiteUrl={globalSiteUrl}
                    imageGalleryEngaged={imageGalleryEngaged}
                />
            )}
        </>
    );
}
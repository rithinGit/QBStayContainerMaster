'use client';
import { useAtom } from "jotai";
import { subCategoriesAtom } from "@/dataSets/subCategoriesDataAtom";
import { useEffect, useRef, useState } from "react";
import { fetchSubCategories } from "@/api/apiServices";
import { currentUserSelectionFilterAtom } from "@/dataSets/currentUserSelectionFilterAtom";

export default function ListingFilterItemSubCategory() {
    ////
    const hasHydratedRef = useRef(false);
    ////
    const [showAllSubCategories, setShowAllSubCategories] = useState(true);
    const [theSubCategoriesDataProgress, setTheSubCategoriesDataProgress] = useState(0);
    const [subCategoriesData, setSubCategoriesData] = useAtom(subCategoriesAtom);
    const [currentUserSelectedFilter, setCurrentUserSelectedFilter] = useAtom(currentUserSelectionFilterAtom);
    const numberOfProgressItems = 6;
    ////
    const getSubCategoriesDataFromApi = async () => {
        ////
        try {
            ////
            setTheSubCategoriesDataProgress(1);
            ////
            let subCategoryData = await fetchSubCategories();
            if (
                subCategoryData?.data?.success && 
                Array.isArray(subCategoryData?.data?.data) && 
                subCategoryData?.data?.data.length > 0
            ) {
                setSubCategoriesData(subCategoryData.data.data);
            }
            ////
        } catch (error) {
            console.log(error);
        } finally {
            setTheSubCategoriesDataProgress(0);
        }
    };
    ////
    const userSelectedASubCategory = (subCategory) => {
        const selectedId = subCategory?.sub_category_id;
        if (!selectedId || selectedId <= 0) return;
        if (currentUserSelectedFilter?.sub_category === selectedId) {
            setCurrentUserSelectedFilter({});
            setShowAllSubCategories(true);
        } else {
            ////Move sub category to the top
            const subCategoryIndex = subCategoriesData.findIndex((item) => item.sub_category_id === selectedId);
            if (subCategoryIndex !== -1) {
                subCategoriesData.splice(subCategoryIndex, 1);
                subCategoriesData.unshift(subCategory);
                setSubCategoriesData([...subCategoriesData]);
            }
            ////
            setCurrentUserSelectedFilter(
                {
                    'sub_category': selectedId,
                    'sub_category_name': subCategory?.sub_category_name,
                    'selectedAttributes': []
                }
            );
            setShowAllSubCategories(false);
            ////
        }
    };
    ////
    useEffect(() => {
        ////With local store atom
        if (!hasHydratedRef.current) {
            // Skip first run — this is likely triggered by initial hydration
            hasHydratedRef.current = true;
            return;
        }
        // Only run when atom value actually changes after hydration
        if (!subCategoriesData || subCategoriesData.length < 1) {
            getSubCategoriesDataFromApi();
        }else{
            ////
            if(
                currentUserSelectedFilter && 
                currentUserSelectedFilter?.sub_category > 0
            ){
                setShowAllSubCategories(false);
            }
            ////
        }
        ////
    }, [subCategoriesData]);
    ////
    useEffect(() => {
        ////
        const timeoutId = setTimeout(() => {
            ////
            if (
                typeof window !== 'undefined' &&
                localStorage.getItem('subcategoryList') !== null
            ) {
                const fromLocalStore = JSON.parse(
                    localStorage.getItem('subcategoryList')
                );
                if (Array.isArray(fromLocalStore) && fromLocalStore.length > 0) {}else{
                    setSubCategoriesData([]);
                    setCurrentUserSelectedFilter({});
                }
                ////
            }else{
                setSubCategoriesData([]);
                setCurrentUserSelectedFilter({});
            }
            ////
        }, 500); // 2000ms = 2 seconds
        // Cleanup to avoid memory leaks
        return () => clearTimeout(timeoutId);
    }, []);
    ////
    return (
        <div
            className={`pb-[30px] ${
                currentUserSelectedFilter?.sub_category &&
                currentUserSelectedFilter?.sub_category > 0
                ? 'border-b-1 border-gray-100'
                : ''
            }`}
        >
            <div className="flex flex-row mt-[20] justify-between">
                    <div>
                        <span className="text-[16px] font-medium md:text-gray-600 text-black">
                            TOP CATEGORY
                        </span>
                    </div>
                    <div className="">
                        
                    </div>
                </div>
            <div className="flex flex-row flex-wrap gap-x-[10px] gap-y-[10px] mt-[12px]">
                {theSubCategoriesDataProgress === 1 ? (
                    <div className="flex flex-wrap w-full overflow-hidden gap-y-[10px] gap-x-[10px]">
                        {Array.from({ length: numberOfProgressItems }).map((_, index) => (
                            <div
                                key={index}
                                className="flex flex-col rounded-md border border-gray-200 px-[8px] py-[5px] animate-pulse"
                                style={{ width: 'calc(33.333% - 7px)' }}
                            >
                                <div className="w-[40%] h-[25px] mt-[3px] bg-gray-200 rounded-sm" />
                                <div className="w-[96%] h-[18px] mt-[3px] bg-gray-200 rounded-sm" />
                            </div>
                        ))}
                    </div>
                ) : (
                    Array.isArray(subCategoriesData) && subCategoriesData.length > 0 && (
                        <div
                            className="flex flex-wrap w-full gap-y-[10px] gap-x-[10px] transition-all duration-300"
                            style={{
                                height: showAllSubCategories ? 'auto' : 150,
                                overflowY: showAllSubCategories ? 'visible' : 'hidden',
                            }}
                        >
                            {subCategoriesData.map((item, index) => (
                                <div
                                    onClick={() => userSelectedASubCategory(item)}
                                    key={index}
                                    className={`group flex flex-col rounded-md border md:border-gray-200 border-gray-300 px-[13px] py-[5px] cursor-pointer 
                                        ${currentUserSelectedFilter?.sub_category === item?.sub_category_id
                                            ? 'bg-[#f93f6c]'
                                            //: 'hover:bg-[#f93f6c]'
                                            : ''
                                        }
                                    `}
                                >
                                    <img
                                        src={item?.sub_category_image}
                                        alt={item?.sub_category_name || 'Subcategory'}
                                        className={`w-[25px] h-[25px] mt-[3px]
                                            ${currentUserSelectedFilter?.sub_category === item?.sub_category_id
                                                ? 'invert brightness-200'
                                                //: 'group-hover:invert group-hover:brightness-200'
                                                : ''
                                            }
                                        `}
                                    />
                                    <span
                                        className={`text-[16px] font-light mt-[3px]
                                            ${currentUserSelectedFilter?.sub_category === item?.sub_category_id
                                                ? 'text-white'
                                                //: 'text-black group-hover:text-white'
                                                : ''
                                            }
                                        `}
                                    >
                                        {item?.sub_category_name || 'Unnamed'}
                                    </span>
                                </div>
                            ))}
                        </div>
                    )
                )}
            </div>
            {Array.isArray(subCategoriesData) && subCategoriesData.length > numberOfProgressItems && (
                <div className="mt-[12px]">
                    <span
                        className="text-[13px] font-normal text-black underline cursor-pointer"
                        onClick={() => setShowAllSubCategories(prev => !prev)}
                    >
                        {showAllSubCategories ? 'Show Less' : 'Show More'}
                    </span>
                </div>
            )}
        </div>
    );
}

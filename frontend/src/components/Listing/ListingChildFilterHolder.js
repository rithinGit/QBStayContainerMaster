'use client';
import { useEffect, useState } from "react";
import { useAtom } from "jotai";
import ListingePagePriceSlider from "./ListingePagePriceSlider";
import ListingFilterCommonCheckBox from "./ListingFilterCommonCheckBox";
import ListingFilterRoomFeatures from "./ListingFilterRoomFeatures";
import ListingFilterStarRatings from "./ListingFilterStarRatings";
import { currentUserSelectionFilterAtom } from "@/dataSets/currentUserSelectionFilterAtom";
import { fetchAttributesDataItem } from "@/api/apiServices";
import { arrangeMasterFilterListOrdering } from "@/helpers/formateTheAttribute";
import MainFilterProgress from "../Progress/MainFilterProgress";

export default function ListingChildFilterHolder() {
    ////
    const [currentUserSelectedFilter, setCurrentUserSelectedFilter] = useAtom(currentUserSelectionFilterAtom);
    const [currentSelectedSubCategory, setCurrentSelectedSubCategory] = useState(0);
    const [theAttributesDataProgress, setTheAttributesDataProgress] = useState(0);
    const [attributesData, setAttributesData] = useState([]);
    ////
    const getAttributeDataFromTheApi = async () => {
        ////
        try {
            ////
            setTheAttributesDataProgress(1);
            ////
            let paramsData = {
                'subCategoryId': currentSelectedSubCategory
            };
            let attributeData = await fetchAttributesDataItem(paramsData);
            if(attributeData?.data?.success && attributeData?.data?.data) {
                ////
                if(Array.isArray(attributeData?.data?.data) && attributeData?.data?.data.length > 0) {
                    ////Valid data
                    let formatedData = arrangeMasterFilterListOrdering(attributeData?.data?.data);
                    if(formatedData && Array.isArray(formatedData) && formatedData.length > 0) {
                        setAttributesData(formatedData);
                    }
                    ////
                }
                ////
            }
            ////
        } catch (error) {
            ////
            console.log(error);
            ////
        } finally {
            ////
            setTheAttributesDataProgress(0);
            ////
        }
        ////
    };
    ////
    useEffect(() => {
        ////
        if(
            currentUserSelectedFilter && 
            Object.keys(currentUserSelectedFilter).length > 0 && 
            currentUserSelectedFilter?.sub_category && 
            currentUserSelectedFilter?.sub_category > 0
        ) {
            ////
            setCurrentSelectedSubCategory(currentUserSelectedFilter?.sub_category);
            ////
        }else{
            ////
            setCurrentSelectedSubCategory(0);
            ////
        }
        ////
    }, [currentUserSelectedFilter]);
    ////
    useEffect(() => {
        ////
        if(currentSelectedSubCategory && currentSelectedSubCategory > 0) {
            ////Get attribute on change of selected subcategory
            setAttributesData([]);
            getAttributeDataFromTheApi();
            ////
        }else{
            ////
            setAttributesData([]);
            ////
        }
        ////
    }, [currentSelectedSubCategory]);
    ////
    return (
        <>
            {theAttributesDataProgress === 1 && <MainFilterProgress />}
            {theAttributesDataProgress === 0 && attributesData?.length > 0 &&
                attributesData.map((theAttribute, index) => {
                    const attributeId = theAttribute?.attribute_master_id;
                    if (attributeId === 48) {
                        return <ListingFilterCommonCheckBox key={index} theAttribute={theAttribute} />;
                    } else if (attributeId === 29) {
                        return <ListingePagePriceSlider key={index} theAttribute={theAttribute} />;
                    } else if (attributeId === 47) {
                        return <ListingFilterStarRatings key={index} theAttribute={theAttribute} />;
                    } else if (attributeId === 9999) {
                        return <ListingFilterRoomFeatures key={index} theAttribute={theAttribute} lastItem={true} />;
                    } else {
                        return <ListingFilterCommonCheckBox key={index} />;
                    }
                })
            }
        </>
    );
}
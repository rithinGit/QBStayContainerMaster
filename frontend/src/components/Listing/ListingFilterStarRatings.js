'use client';
import { useAtom } from "jotai";
import { currentUserSelectionFilterAtom } from "@/dataSets/currentUserSelectionFilterAtom";
import { useUserSelectedCheckFilterHelper } from "@/helpers/userSelectedCheckFilterHelper";

export default function ListingFilterStarRatings({ theAttribute }) {
    ////
    const [currentUserSelectedFilter, setCurrentUserSelectedFilter] = useAtom(currentUserSelectionFilterAtom);
    ////
    const { userSelectedCommonCheckBox,checkTheSelectedAttributeItemInSelection } = useUserSelectedCheckFilterHelper({
        currentUserSelectedFilter,
        setCurrentUserSelectedFilter,
        theAttribute
    });
    ////tar label to value mapping
    const starLabelToValue = {
        'One Star': 1,
        'Two Star': 2,
        'Three Star': 3,
        'Four Star': 4,
        'Five Star': 5
    };
    ////Sort and enhance star rating list
    const formattedStarRating = [...(theAttribute?.subCategoryBasedSubListFilterData || [])]
    .map(item => ({
        ...item,
        star_value: starLabelToValue[item.sub_attribute_filter_name] || 0
    })).sort((a, b) => a.star_value - b.star_value);
    ////
    return (
        <>
            <div className="border-b-1 border-gray-100 pb-[30]">
                <div className="flex flex-row mt-[20] justify-between">
                    <div>
                        <span className="text-[16px] font-medium md:text-gray-600 text-black">
                            STAR RATING
                        </span>
                    </div>
                    <div className="">
                    </div>
                </div>
                <div className="flex flex-row gap-x-[5] mt-[16]">
                    {formattedStarRating?.map((attribute, index) => (
                        <div 
                            key={index}
                            onClick={() => userSelectedCommonCheckBox(attribute)}
                            className={`flex-1 h-[40] rounded-md border-1 md:border-gray-200 border-gray-300 flex flex-row justify-center cursor-pointer
                                ${
                                    checkTheSelectedAttributeItemInSelection(attribute)
                                    ? 'bg-[#f93f6c]'
                                    //: 'hover:bg-[#f93f6c]'
                                    : ''
                                }
                            `}
                        >
                            <span 
                                className={`text-[14px] font-normal text-black mt-[10]
                                    ${
                                        checkTheSelectedAttributeItemInSelection(attribute)
                                        ? 'text-white'
                                        //: 'text-black group-hover:text-white'
                                        : ''
                                    }
                                `}
                            >
                                {attribute?.star_value}
                            </span>
                            <img
                                src="/images/star_rating.png"
                                alt="star"
                                className={`w-[16] h-[16] ml-[5] mt-[11]
                                    ${
                                        checkTheSelectedAttributeItemInSelection(attribute)
                                        ? 'invert brightness-200'
                                        //: 'group-hover:invert group-hover:brightness-200'
                                        : ''
                                    }
                                `}
                            />
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
}
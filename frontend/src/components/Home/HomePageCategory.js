import HomeCategoryIntraction from "@/components/Home/HomeIntractions/HomeCategoryIntraction";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline";

export default function HomePageCategory({subCategoryList}) {
    return (
        <>
            {/* SSR */}
            <div className="px-[5] md:px-[20]">
                <div className="flex flex-row mt-[80]" id="categorySSR">
                    <div className="w-[45] h-[45] rounded-full border border-gray-200 mt-[30] flex items-center justify-center">
                        <ChevronLeftIcon className="w-[20px] h-[20px] text-gray-800" />
                    </div>
                    <div className="flex-1 flex flex-row">
                        {subCategoryList.slice(0, 6).map((subCategory, index) => (
                            <div key={index} className="flex-1 items-center justify-center flex flex-col">
                                <div className="w-[80] h-[80] rounded-full border border-gray-200 flex flex-row items-center justify-center">
                                    <img 
                                        className="w-[35] h-[35]"
                                        src={subCategory?.sub_category_image || ""}
                                        alt={subCategory?.sub_category_name || "Category Icon"}
                                    />
                                </div>
                                <div className="mt-[10]">
                                    <span className="text-base text-gray-800 font-normal">
                                        {subCategory?.sub_category_name || "Category"}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="w-[45] h-[45] rounded-full border border-gray-200 mt-[30] flex items-center justify-center">
                        <ChevronRightIcon className="w-[20px] h-[20px] text-gray-800" />
                    </div>
                </div>
                {/* CSR */}
                <HomeCategoryIntraction subCategoryList={subCategoryList} />
            </div>
        </>
    );
}
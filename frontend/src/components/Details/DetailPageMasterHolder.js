import DetailPageAmeneties from "./DetailPageAmeneties";
import DetailPageDescription from "./DetailPageDescription";
import DetailPageHeader from "./DetailPageHeader";
import DetailPageHosted from "./DetailPageHosted";
import DetailPageImageList from "./DetailPageImageList";
import DetailPageImportant from "./DetailPageImportant";
import DetailPageLocation from "./DetailPageLocation";
import DetailPageMainFeature from "./DetailPageMainFeature";
import DetailPageNearestPlaces from "./DetailPageNearestPlaces";
import DetailPagePriceSection from "./DetailPagePriceSection";
import DetailPageRelatedAds from "./DetailPageRelatedAds";
import DetailPageTitle from "./DetailPageTitle";


export default async function DetailPageMasterHolder({detailPageData,globalSiteUrl}) {
    ////
    ////
    return (
        <div className='w-full overflow-hidden'>
            <DetailPageHeader 
                detailPageData={detailPageData}
                globalSiteUrl={globalSiteUrl}
                fromWhere={1}
            />
            <DetailPageImageList 
                detailPageData={detailPageData}
                globalSiteUrl={globalSiteUrl}
            />
            <div className='md:flex md:flex-row md:mt-[30] mt-[20] md:px-[20] px-[10] gap-x-[20]'>
                <div className='md:w-[790] w-full'>
                    <DetailPageTitle 
                        detailPageData={detailPageData} 
                    />
                    <DetailPageMainFeature 
                        detailPageData={detailPageData}
                    />
                    <DetailPageDescription 
                        detailPageData={detailPageData}
                    />
                    <DetailPageAmeneties
                        detailPageData={detailPageData}
                        globalSiteUrl={globalSiteUrl}
                    />
                    <DetailPageImportant/>
                </div>
                <div className='md:w-[400] w-full'>
                    <DetailPagePriceSection 
                        detailPageData={detailPageData}
                    />
                    <DetailPageHosted 
                        detailPageData={detailPageData}
                        globalSiteUrl={globalSiteUrl}
                    />
                    <DetailPageLocation 
                        detailPageData={detailPageData}
                        globalSiteUrl={globalSiteUrl}
                    />
                </div>
            </div>
            <DetailPageNearestPlaces 
                detailPageData={detailPageData}
            />
            <DetailPageRelatedAds 
                detailPageData={detailPageData}
                globalSiteUrl={globalSiteUrl}
            />
        </div>  
    );
    ////
}
import DetailPageHeader from "../Details/DetailPageHeader";
import ReservePageReserveHolder from "./ReservePageReserveHolder";


export default async function ReservePageMasterHolder({detailPageData,globalSiteUrl}) {
    ////
    return (
        <div className="">
            <DetailPageHeader 
                detailPageData={detailPageData}
                globalSiteUrl={globalSiteUrl}
                fromWhere={2}
            />
            <div className="w-full flex flex-row px-[20] gap-[35]">
                <ReservePageReserveHolder 
                    detailPageDataApi={detailPageData}
                    globalSiteUrl={globalSiteUrl}
                    fromWhere={2}
                />
            </div>
        </div>
    );
    ////
}
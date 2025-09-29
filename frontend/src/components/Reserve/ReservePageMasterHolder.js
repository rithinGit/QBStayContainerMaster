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
            <div className="w-full block md:flex flex-row md:px-[20] px-[10] gap-[35]">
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
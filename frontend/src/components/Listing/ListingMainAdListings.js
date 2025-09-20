import ListingPageAdItemWorker from "./ListingPageAdItemWorker";
import ListingPageDynamicHeaderOne from "./ListingPageDynamicHeaderOne";
import ListingPageFabAndSideBar from "./ListingPageFabAndSideBar";
import ListingSelectedFilterItems from "./ListingSelectedFilterItems";


export default function ListingMainAdListings() {
    ////
    const globalSiteUrl = process.env.SITE_GLOBAL_URL;
    ////
    return (
        <>
            <ListingPageDynamicHeaderOne/>
            <ListingSelectedFilterItems/>
            <ListingPageAdItemWorker globalSiteUrl={globalSiteUrl}/>
            <ListingPageFabAndSideBar/>
        </>
    );
}
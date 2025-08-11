
import ListingChildFilterHolder from "./ListingChildFilterHolder";
import ListingFilterItemSubCategory from "./ListingFilterItemSubCategory";
import ListingPageFilterAndReset from "./ListingPageFilterAndReset";

export default function ListingMasterFilterHolder() {
    return (
        <>
            <ListingPageFilterAndReset/>
            <ListingFilterItemSubCategory/>
            <ListingChildFilterHolder/>
        </>
    );
}
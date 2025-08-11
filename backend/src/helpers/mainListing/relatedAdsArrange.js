
const relatedAdsArrange = (requestObject) => {
    ////
    let theAdIdComes = 0;
    if(requestObject?.related_ad_unique_id){
        theAdIdComes = requestObject?.related_ad_unique_id;
    }
    ////Make string first from number
    theAdIdComes = theAdIdComes.toString();
    ////Get everything after the 8th character (i.e., index 8 to the end)
    let theAdUniqueId = theAdIdComes.substr(8);
    ////Get the first 8 characters (i.e., index 0 to 8)
    let adUniqueDate = theAdIdComes.substr(0, 8);
    ////
    if(theAdUniqueId && theAdUniqueId > 0){
        ////
        return ` AND ad_master_main_hold.ad_master_main_id IN (
            SELECT 
                master_refer_id 
            FROM 
                ad_master_reference_list 
            WHERE master_stay_id = (
                SELECT 
                    master_stay_id 
                FROM 
                    ad_master_reference_list 
                WHERE master_refer_id = ${theAdUniqueId} LIMIT 1
            ) 
            AND master_refer_id != ${theAdUniqueId} 
        )`;
        ////
    }else{
        ////
        return "";
        ////
    }
    ////
};

module.exports = relatedAdsArrange;
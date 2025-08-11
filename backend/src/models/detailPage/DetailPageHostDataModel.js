const logger = require('../../extraPackage/logger');
const db = require('../../config/database');

const DetailPageHostDataModel = async (theAdUniqueId) => {
    ////
    try {
        ////
        const sqlQuery = `
            SELECT
                ad_master_main_hold.ad_master_main_id,
                user_social_account_data_facebook.user_social_account_data_fb_facebook_id,
                user_social_account_data_instagram.user_social_account_data_insta_instagram_id,
                user_profile_voting_master.user_profile_voting_master_total_vote,
                user_profile_voting_master.user_profile_voting_master_number_of_votes
            FROM
                ad_master_main_hold
            LEFT JOIN 
                user_social_account_data_facebook 
            ON 
                user_social_account_data_facebook.user_social_account_data_fb_user_id = ad_master_main_hold.ad_master_main_user_id AND
                user_social_account_data_facebook.user_social_account_data_fb_status = 1
            LEFT JOIN 
                user_social_account_data_instagram 
            ON 
                user_social_account_data_instagram.user_social_account_data_insta_user_id = ad_master_main_hold.ad_master_main_user_id AND 
                user_social_account_data_instagram.user_social_account_data_insta_status = 1 
            LEFT JOIN 
                user_profile_voting_master 
            ON 
                user_profile_voting_master.user_profile_voting_master_user = ad_master_main_hold.ad_master_main_user_id
            WHERE 
                ad_master_main_hold.ad_master_main_id = ${theAdUniqueId}
            LIMIT 1
        `;
        ////
        const [dataFetcherSql] = await db.query(sqlQuery);
        if(dataFetcherSql && dataFetcherSql.length > 0){
            return dataFetcherSql[0];
        }else{
            return null;
        }
        ////
    } catch (error) {
        logger.error("Error in DetailPageHostDataModel: " + error);
        return null;
    }
    ////
};

module.exports = DetailPageHostDataModel;
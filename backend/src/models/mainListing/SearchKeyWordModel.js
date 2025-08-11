const checkMySqlInjectionCode = require('../../utils/checkForMySqlInjection');
const logger = require('../../extraPackage/logger');
const db = require('../../config/database');

const mainListingSearchKeyword = async (searchWord) => {
    ////Check for SQL injection
    if (checkMySqlInjectionCode(searchWord)) {
        logger.error("SQL Injection detected in searchKeywordModel"+" - "+searchWord);
        return null;
    }
    ////
    try {
        ////Get keywords first
        const sqlQuery = `
            SELECT 
                main_listing_serch_key_words_type AS assignTypes,
                main_listing_serch_key_words_main_category AS theCategory,
                main_listing_serch_key_words_sub_category AS subCategory
            FROM 
                main_listing_search_key_words
            WHERE 
                main_listing_serch_key_words_status = 1
            AND 
                main_listing_serch_key_words_keyword = '${searchWord}'
            LIMIT 1
        `;
        const [dataFetcherSql] = await db.query(sqlQuery);
        if (!dataFetcherSql || dataFetcherSql.length === 0) {
            return null; // Return null if no matching record is found
        }else{
            return dataFetcherSql[0];
        }
        ////
    } catch (error) {
        logger.error("Error in mainListingSearchKeyword: " + error);
        return null;
    }
    ////
};

module.exports = mainListingSearchKeyword;
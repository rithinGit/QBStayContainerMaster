const checkMySqlInjectionCode = require('../../utils/checkForMySqlInjection');
const logger = require('../../extraPackage/logger');

function pageLimiterSqlFunction(pageLimiterDatas , mainListingPageLimit) {
    ////
    let pageLimiterSqlDataString = '';
    ////
    if(pageLimiterDatas && pageLimiterDatas?.current_page_loadings){
        ////
        pageLimiterDatas = pageLimiterDatas?.current_page_loadings;
        ////Check for SQL injection
        let injectionFailed = true;
        if (checkMySqlInjectionCode(pageLimiterDatas)) {
            injectionFailed = false;
            logger.error("SQL Injection detected in pageLimiterSqlFunction"+" - "+pageLimiterDatas);
        }
        ////
        if (pageLimiterDatas > 0 && injectionFailed) {
            const startingPositionPoint = pageLimiterDatas * mainListingPageLimit;
            pageLimiterSqlDataString = ` LIMIT ${startingPositionPoint} , ${mainListingPageLimit}`;
        } else {
            pageLimiterSqlDataString = ` LIMIT 0 , ${mainListingPageLimit}`;
        }
        ////
    }else{
        pageLimiterSqlDataString = ` LIMIT 0 , ${mainListingPageLimit}`;
    }
    ////
    return pageLimiterSqlDataString;
    ////
}

module.exports = pageLimiterSqlFunction;
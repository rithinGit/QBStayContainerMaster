const logger = require('../extraPackage/logger');

const checkMySqlInjectionCode = (codeComes) => {
    ////
    try {
        ////
        if (typeof codeComes !== 'string') return false;
        // Basic patterns of SQL injection (you can enhance this list)
        const injectionPatterns = [
            /(\bUNION\b|\bSELECT\b|\bINSERT\b|\bUPDATE\b|\bDELETE\b|\bDROP\b|\b--\b|\bOR\b\s+1=1|\bAND\b\s+1=1)/i,
            /('|").*?('|").*?--/,
            /['";=]/,
        ];
        ////
        return injectionPatterns.some(pattern => pattern.test(codeComes));
        ////
    } catch (error) {
        ////
        logger.error('Error in checkMySqlInjectionCode - ', error);
        return false
        ////
    }
    ////
};

module.exports = checkMySqlInjectionCode;

// console.log(checkMySqlInjectionCode("SELECT * FROM users")); // true
// console.log(checkMySqlInjectionCode("Robert'); DROP TABLE Students;--")); // true
// console.log(checkMySqlInjectionCode("hello world")); // false
// console.log(checkMySqlInjectionCode("1 OR 1=1")); // true
// console.log(checkMySqlInjectionCode("safeInput123")); // false
// console.log(checkMySqlInjectionCode("admin' OR '1'='1")); // true
// console.log(checkMySqlInjectionCode(123)); // false (non-string input)
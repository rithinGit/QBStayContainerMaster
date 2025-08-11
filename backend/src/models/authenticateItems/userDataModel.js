const db = require('../../config/database');
const logger = require('../../extraPackage/logger');
const checkMySqlInjectionCode = require('../../utils/checkForMySqlInjection');
const { createUserWhenTheyAreNotInOnUsers } = require('./createUserDataModel');

////Get user data by id
const getUserDataByEmail = async (email,googleLoginData,facebookLoginData,provider) => {
    ////
    try {
        // Check for SQL injection
        if (checkMySqlInjectionCode(email)) {
            return 2; // Injection attempt
        }
        ////
        const [result] = await db.query(
            `
            SELECT id, name, email, created_at 
            FROM users 
            WHERE email = ? 
            LIMIT 1
            `,
            [email]
        );
        ////0
        if (result.length > 0) {
            return result[0]; // Return user object
        } else {
            ////User not found go for register when google or facebook
            if(
                provider && 
                (provider == 1 || provider == 2) && 
                (googleLoginData || facebookLoginData)
            ){
                ////
                const registerLogin = createUserWhenTheyAreNotInOnUsers(
                    provider,
                    googleLoginData,
                    facebookLoginData
                );
                if(registerLogin){
                    return registerLogin;
                }else{
                    return 5;
                }
                ////
            }
            ////
            return 3; // Not found
        }
        ////
    } catch (error) {
        logger.error('getUserDataById Error:', error);
        return 4; // Error
    }
    ////
};


module.exports = {
    getUserDataByEmail
};

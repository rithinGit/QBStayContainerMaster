const logger = require('../extraPackage/logger');
const formatToJsonFromTheStringBody   = require('../utils/requestBodyJsonFormat');
const jwtFunctionUtils = require('../utils/jwtFunctionUtils');
const authModelFunction = require('../models/authenticateItems/authenticateModel');
const userDataModel = require('../models/authenticateItems/userDataModel');
const googleSocialLoginReturn = require('../helpers/authItem/googleLogin');
const facebookSocialLoginReturn = require('../helpers/authItem/facebookLogin');

////User login here
const userLoginCheckAndProceed = async (requestData) => {
    ////
    try {
        ////The string object comes
        const requestObject = formatToJsonFromTheStringBody(requestData);
        if(requestObject == null){}
        ////
        let theToken = requestObject?.provider_token;
        let provider = requestObject?.provider_type;
        ////Valid when token and provider
        if(
            theToken && theToken.length > 10 && 
            (provider == 1 || provider == 2)
        ){
            ////The user data db
            let loginUserEmail = "";
            let userSocialAvatar = "";
            ////When register in logic
            let googleLoginData = null;
            let facebookLoginData = null;
            ////Validate and get if fb fb data else google
            if(provider == 1){
                ////
                googleLoginData = await googleSocialLoginReturn(theToken);
                if (
                    googleLoginData && 
                    typeof googleLoginData === 'object' 
                    && !Array.isArray(googleLoginData) && 
                    googleLoginData?.email
                ) {
                    ////Valid user google
                    loginUserEmail = googleLoginData?.email;
                    userSocialAvatar = googleLoginData?.pic;
                    ////
                }
                ////
            }else if(provider == 2){
                ////
                facebookLoginData = await facebookSocialLoginReturn(theToken);
                if (
                    facebookLoginData && 
                    typeof facebookLoginData === 'object' 
                    && !Array.isArray(facebookLoginData) && 
                    facebookLoginData?.email
                ) {
                    ////Valid user google
                    loginUserEmail = facebookLoginData?.email;
                    userSocialAvatar = facebookLoginData?.pic;
                    ////
                }
                ////
            }
            ////Get user data when emaii is ready
            if(!loginUserEmail || loginUserEmail.length < 3){
                return 5;
            }
            ////Get user data when create one /////####
            const userDataFromDb = await userDataModel.getUserDataByEmail(loginUserEmail,googleLoginData,facebookLoginData,provider);
            if(
                userDataFromDb && 
                typeof userDataFromDb === 'object' 
                && !Array.isArray(userDataFromDb) && 
                userDataFromDb?.email && 
                userDataFromDb?.id
            ){
                ////Get user data by email
                let theUserData = {
                    userId : userDataFromDb?.id ? userDataFromDb?.id : 0,
                    fullName : userDataFromDb?.name ? userDataFromDb?.name : "",
                    emailAddress : userDataFromDb?.email ? userDataFromDb?.email : "",
                    avatarUrl : userSocialAvatar,
                    provider : provider
                };
                ////Valid user
                if(theUserData && theUserData?.userId > 0){
                    ////User id as token
                    const tokenData = {
                        id : theUserData.userId
                    };
                    ////Refresh and access
                    const accessToken = jwtFunctionUtils.generateAccessToken(tokenData);
                    const refreshToken = jwtFunctionUtils.generateRefreshToken(tokenData);
                    ////Save refresh on table if no create
                    const userTokenData = await authModelFunction.upsertUserRefreshToken(
                        theUserData.userId,
                        refreshToken
                    );
                    ////
                    if(
                        userTokenData && 
                        (userTokenData === 1 || userTokenData === 4)
                    ){
                        ////Create or update refresh token
                        return {
                            theUserData : theUserData,
                            accessToken : accessToken,
                            refreshToken : refreshToken
                        };
                        ////
                    }else{
                        return 4;
                    }
                    ////
                }else{
                    return 3; ////Not valid user
                }
            }else{
                return 6; ////Not valid user
            }
            ////
        }else{
            return 2; ////Not valid request
        }
        ////
    }catch (error) {
        logger.error("Error in userLoginCheckAndProceed: ", error);
    }
    ////
};

////Token refresh here
const refreshUserTokenCheckAndProceed = async (requestData) => {
    ////
    try {
        ////The string object comes
        const requestObject = formatToJsonFromTheStringBody(requestData);
        if(requestObject == null){}
        ////Valid when token
        if(
            requestObject && requestObject?.refreshToken && 
            requestObject?.refreshToken.length > 10
        ){
            ////Valid refresh token
            const refreshToken = requestObject?.refreshToken;
            if(!refreshToken || refreshToken.length < 10){
                return 3;
            }
            ////Check token on db refresh
            const getRefreshFromDb = await authModelFunction.getRefreshTokenStatus(
                refreshToken
            );
            if (
                getRefreshFromDb && 
                typeof getRefreshFromDb === 'object' 
                && !Array.isArray(getRefreshFromDb) && 
                getRefreshFromDb?.user_id && 
                getRefreshFromDb?.user_id > 0
            ) {}else{
                ////Not found that token
                return 6;
            }
            ////
            try {
                /////
                const theTokenData = jwtFunctionUtils.verifyRefreshToken(refreshToken);
                ////
                if(theTokenData && theTokenData?.id > 0){
                    ////
                    const payload = { id: theTokenData.id };
                    const accessToken = jwtFunctionUtils.generateAccessToken(payload);
                    const refreshToken = jwtFunctionUtils.generateRefreshToken(payload);
                    ////Save to table and delete old or update
                    const userTokenData = await authModelFunction.upsertUserRefreshToken(
                        theTokenData.id,
                        refreshToken
                    );
                    ////
                    if(
                        userTokenData && 
                        (userTokenData === 1 || userTokenData === 4)
                    ){
                        ////Create or update refresh token
                        return {
                            ///user data here
                            accessToken : accessToken,
                            refreshToken : refreshToken
                        };
                        ////
                    }else{
                        return 7;
                    }
                    ////
                }else{
                    ////Delete token from table
                    const deleteToken = await authModelFunction.deleteUserRefreshToken(theTokenData.id);
                    return 5;
                }
                ////
            } catch (err) {
                ////
                logger.error("Error in userRefreshCheckAndProceed 1 : ", err);
                return 4;
                ////
            }
            ////
        }else{
            return 2; ////Not valid request
        }
        ////
    }catch (error) {
        logger.error("Error in userRefreshCheckAndProceed: ", error);
    }
    ////
}

////Logout from here
const logoutUserSessionAndProceed = async (requestData) => {
    ////
    try {
        ////The string object comes
        const requestObject = formatToJsonFromTheStringBody(requestData);
        if(requestObject == null){}
        ////Valid when token
        if(
            requestObject && requestObject?.refreshToken && 
            requestObject?.refreshToken.length > 10
        ){
            ////Valid refresh token
            const refreshToken = requestObject?.refreshToken;
            if(!refreshToken || refreshToken.length < 10){
                return 3;
            }
            ////Check token on db refresh ####
            try {
                /////
                const theTokenData = jwtFunctionUtils.verifyRefreshToken(refreshToken);
                ////
                if(theTokenData && theTokenData?.id > 0){
                    ////
                    const deleteToken = await authModelFunction.deleteUserRefreshToken(theTokenData.id);
                    if(deleteToken){
                        return 1;
                    }else{
                        return 6;
                    }
                    ////
                }else{
                    return 5;
                }
                ////
            } catch (err) {
                ////
                logger.error("Error in userLogoutCheckAndProceed 1 : ", err);
                return 4;
                ////
            }
            ////
        }else{
            return 2; ////Not valid request
        }
        ////
    }catch (error) {
        logger.error("Error in userLogoutCheckAndProceed: ", error);
    }
    ////
}

module.exports = {
    userLoginCheckAndProceed,
    refreshUserTokenCheckAndProceed,
    logoutUserSessionAndProceed
};
const logger = require('../../extraPackage/logger');
const axios = require('axios');

const googleSocialLoginReturn = async (theToken) => {
    ////Get the login data
    try {
        ////
        if (!theToken) {
            return 2;
        }
        ////
        const response = await axios.get("https://www.googleapis.com/oauth2/v3/userinfo", {
            headers: {
                Authorization: `Bearer ${theToken}`
            }
        });
        ////
        if(
            response && response?.data && 
            response?.data?.email && 
            response?.data?.email.length > 0 &&
            response?.data?.name && 
            response?.data?.sub
        ){
            return {
                email: response?.data?.email ? response?.data?.email : null,
                name: response?.data?.name ? response?.data?.name : null,
                sub: response?.data?.sub ? response?.data?.sub : null,
                pic : response?.data?.picture ? response?.data?.picture : null
            }
        }else{
            return 4;
        }
        ////
    } catch (error) {
        logger.error("Error in googleLoginReturn: ", error);
        return 3;
    }
    ////
}

module.exports = googleSocialLoginReturn;
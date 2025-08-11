const logger = require('../../extraPackage/logger');
const axios = require('axios');

const facebookSocialLoginReturn = async (theToken) => {
    ////Get the login data
    try {
        ////
        if (!theToken) {
            return 2;
        }
        ////
        const facebookGraphUrl = `https://graph.facebook.com/me?fields=id,name,email,picture&access_token=${theToken}`;
        const response = await axios.get(facebookGraphUrl);
        ////
        if(
            response && 
            response?.data && 
            response?.data?.email && 
            response?.data?.email.length > 0 &&
            response?.data?.name && 
            response?.data?.id
        ){
            return {
                email: response?.data?.email ? response?.data?.email : null,
                name: response?.data?.name ? response?.data?.name : null,
                sub: response?.data?.id ? response?.data?.id : null,
                pic : response?.data?.picture?.data?.url ? response?.data?.picture?.data?.url : null
            }
        }else{
            return 4;
        }
        ////
    } catch (error) {
        logger.error("Error in facebookSocialLoginReturn: ", error);
        return 3;
    }
    ////
}

module.exports = facebookSocialLoginReturn;
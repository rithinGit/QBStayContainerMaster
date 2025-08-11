const logger = require('../extraPackage/logger');
const userAuthService = require('../services/authBasedService');

exports.loginFromHere = async (req, res, next) => {
    ////
    try {
        ////Get data
        let initiateLogin = await userAuthService.userLoginCheckAndProceed(req);
        if (
            initiateLogin && 
            typeof initiateLogin === 'object' 
            && !Array.isArray(initiateLogin) && 
            initiateLogin?.accessToken && 
            initiateLogin?.refreshToken
        ) {
            ////Safe to use initiateLogin as an object
            res.status(200).json({
                success: true,
                message: "Login data received successfully",
                data: initiateLogin
            });
            ////
        }else{
            res.status(500).json({
                success: false,
                message: "Login data received error E1",
                data: null
            });
        }
        ////
    } catch (error) {
        ////
        logger.error('Server error login controller - ', error);
        ////
        res.status(500).json({
            success: false,
            message: "Login data received error E2",
            data: null
        });
        ////
    }
    ////
};

exports.refreshUserToken = async (req, res, next) => {
    ////
    try {
        ////Get data
        let refreshToken = await userAuthService.refreshUserTokenCheckAndProceed(req);
        if (
            refreshToken && 
            typeof refreshToken === 'object' 
            && !Array.isArray(refreshToken) && 
            refreshToken?.accessToken && 
            refreshToken?.refreshToken
        ) {
            ////Safe to use initiateLogin as an object
            res.status(200).json({
                success: true,
                message: "Refresh data received successfully",
                data: refreshToken
            });
            ////
        }else{
            res.status(500).json({
                success: false,
                message: "Refresh data received error E2",
                data: null
            });
        }
        ////
    } catch (error) {
        ////
        logger.error('Server error refresh controller - ', error);
        ////
        res.status(500).json({
            success: false,
            message: "Refresh data received error E1",
            data: null
        });
        ////
    }
    ////
};

exports.logoutUserSession = async (req, res, next) => {
    ////
    try {
        ////Get data
        let logoutSession = await userAuthService.logoutUserSessionAndProceed(req);
        if(logoutSession && logoutSession == 1){
            ////
            res.status(200).json({
                success: true,
                message: "Logout successfully",
                data: null
            });
            ////
        }else{
            ////
            res.status(500).json({
                success: false,
                message: "Logout data received error E1",
                data: logoutSession
            });
            ////
        }
        ////
    } catch (error) {
        ////
        res.status(500).json({
            success: false,
            message: "Logout data received error E2",
            data: null
        });
        ////
    }
    ////
};
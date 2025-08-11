const jwt = require("jsonwebtoken");
const logger = require('../extraPackage/logger');

const {
    accessTokenSecret,
    refreshTokenSecret,
    accessTokenExpiresIn,
    refreshTokenExpiresIn
} = require("../config/jwt");

exports.generateAccessToken = (user) => {
    try {
        return jwt.sign({ id: user.id }, accessTokenSecret, {
            expiresIn: accessTokenExpiresIn
        });
    } catch (error) {
        logger.error("Error generating access token:", error);
        return null;
    }
};

exports.generateRefreshToken = (user) => {
    try {
        return jwt.sign({ id: user.id }, refreshTokenSecret, {
            expiresIn: refreshTokenExpiresIn
        });
    } catch (error) {
        logger.error("Error generating refresh token:", error);
        return null;
    }
};

exports.verifyRefreshToken = (token) => {
    try {
        return jwt.verify(token, refreshTokenSecret);
    } catch (error) {
        logger.error("Error verifying refresh token:", error);
        return null;
    }
};

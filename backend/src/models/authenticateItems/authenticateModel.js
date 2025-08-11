const checkMySqlInjectionCode = require('../../utils/checkForMySqlInjection');
const logger = require('../../extraPackage/logger');
const db = require('../../config/database'); // mysql2/promise connection

/**
 * Insert or update a user's refresh token.
 */
const upsertUserRefreshToken = async (user_id, refresh_token) => {
    ////
    try {
        ////
        if (
            checkMySqlInjectionCode(user_id) ||
            checkMySqlInjectionCode(refresh_token)
        ) {
            return 2;
        }
        ////
        const [checkResult] = await db.query(
            'SELECT id FROM user_refresh_token WHERE user_id = ? LIMIT 1',
            [user_id]
        );
        ////
        if (checkResult.length > 0) {
            ////
            const [updateResult] = await db.query(
                `
                UPDATE user_refresh_token
                SET refresh_token = ?, updated_at = NOW(), status = 1
                WHERE user_id = ?
                `,
                [refresh_token, user_id]
            );
            ////
            if(updateResult.affectedRows > 0){
                return 1; /////
            }else{
                return 3;
            }
            ////
        } else {
            const [insertResult] = await db.query(
                `
                INSERT INTO user_refresh_token
                (user_id, refresh_token, status, created_at, updated_at)
                VALUES (?, ?, 1, NOW(), NOW())
                `,
                [user_id, refresh_token]
            );
            ////
            if(insertResult.affectedRows > 0){
                return 4; ////
            }else{
                return 5;
            }
            ////
        }
    } catch (err) {
        logger.error('upsertUserRefreshToken Error:', err);
        return 6;
    }
};

/**
 * Delete a user's refresh token.
 */
const deleteUserRefreshToken = async (user_id) => {
    ////
    try {
        ////
        if (checkMySqlInjectionCode(user_id)) {
            return 2;
        }
        ////
        const [deleteResult] = await db.query(
            'DELETE FROM user_refresh_token WHERE user_id = ?',
            [user_id]
        );
        ////
        if(deleteResult.affectedRows > 0){
            return 1;
        }else{
            return 3;
        }
        ////
    } catch (err) {
        logger.error('deleteUserRefreshToken Error:', err);
        return 4;
    }
    ////
};

/**
 * Get a user's refresh token.
 */
const getUserRefreshToken = async (user_id) => {
    ////
    try {
        ////
        if (checkMySqlInjectionCode(user_id)) {
            return 2;
        }
        ////
        const [result] = await db.query(
            `
            SELECT refresh_token,
            status,updated_at 
            FROM user_refresh_token 
            WHERE user_id = ? AND status = 1 
            LIMIT 1
            `,
            [user_id]
        );
        ////
        if (result.length > 0) {
            return result[0];
        }else{
            return 3;
        }
        /////
    } catch (err) {
        logger.error('getUserRefreshToken Error:', err);
        return 4;
    }
};

/**
 * Get token details by refresh token value
 */
const getRefreshTokenStatus = async (refresh_token) => {
    ////
    try {
        ////
        if (checkMySqlInjectionCode(refresh_token)) {
            return 2; // SQL injection attempt
        }
        ////
        const [result] = await db.query(
            `
            SELECT user_id, status, updated_at 
            FROM user_refresh_token 
            WHERE refresh_token = ? AND status = 1 
            LIMIT 1
            `,
            [refresh_token]
        );
        ////
        if (result.length > 0) {
            return result[0];
        } else {
            return 3; // Token not found
        }
        ////
    } catch (err) {
        logger.error('getRefreshTokenStatus Error:', err);
        return 4; // Internal error
    }
};

module.exports = {
    upsertUserRefreshToken,
    deleteUserRefreshToken,
    getUserRefreshToken,
    getRefreshTokenStatus
};
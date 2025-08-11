const db = require('../../config/database');
const logger = require('../../extraPackage/logger');
const numberFormat = require('../../utils/forNumberFormatPricing');
const crypto = require('crypto');

const createUserWhenTheyAreNotInOnUsers = async (provider, googleLoginData, facebookLoginData) => {
    ////
    const connection = await db.getConnection();
    await connection.beginTransaction();
    ////
    try {
        ////
        const [existingUser] = await connection.query(
            'SELECT id, name, email, created_at FROM users WHERE email = ? LIMIT 1',
            [googleLoginData?.email]
        );
        ////
        let userDataSet = null;
        const socialDataSet = provider == 1 ? googleLoginData : facebookLoginData;
        ////
        if (existingUser.length === 0 && socialDataSet?.name) {
            ////
            const now = new Date();
            const timestamp = now.getTime();
            const randNum = numberFormat(Math.floor(1000 + Math.random() * 9000)); // 4-digit formatted random number
            const hashCode = crypto.createHash('sha1').update(`${timestamp}-${randNum}`).digest('hex').substring(0, 20);
            ////
            const [userInsertResult] = await connection.query(
                `INSERT INTO users (name, email, password, remember_token, created_at, updated_at)
                 VALUES (?, ?, ?, ?, ?, ?)`,
                [
                    socialDataSet?.name,
                    socialDataSet?.email,
                    hashCode,
                    hashCode,
                    now,
                    now
                ]
            );
            ////
            const userId = userInsertResult.insertId;
            ////
            if (provider == 1) {
                ////
                await connection.query(
                    `INSERT INTO user_google_master (
                        user_google_master_user_id,
                        user_google_master_google_id,
                        user_google_master_created_date,
                        user_google_master_updated_date
                    ) VALUES (?, ?, ?, ?)`,
                    [userId, socialDataSet?.sub, now, now]
                );
                ////
            } else {
                ////
                await connection.query(
                    `INSERT INTO user_facebook_master (
                        user_facebook_master_user_id,
                        user_facebook_master_fb_id,
                        user_facebook_master_created_date,
                        user_facebook_master_updated_date
                    ) VALUES (?, ?, ?, ?)`,
                    [userId, socialDataSet?.sub, now, now]
                );
                ////
            }
            // Fetch and return the newly inserted user
            const [newUserData] = await connection.query(
                'SELECT id, name, email, created_at FROM users WHERE id = ? LIMIT 1',
                [userId]
            );
            ////
            userDataSet = newUserData[0];
            ////
        } else {
            ////
            userDataSet = existingUser[0];
            ////
        }
        ////
        await connection.commit();
        connection.release();
        return userDataSet;
        ////
    } catch (error) {
        ////
        await connection.rollback();
        connection.release();
        logger.error('Error in createUserWhenTheyAreNotInOnUsers:', error);
        return null;
        ////
    }
    ////
}

module.exports = {
    createUserWhenTheyAreNotInOnUsers
};

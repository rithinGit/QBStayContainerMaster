const dayjs = require('dayjs');
const logger = require('../../extraPackage/logger');
const db = require('../../config/database');

const adViewCounterModelAdCount = async (adIdComes) => {
    ////
    let returnerStatus = 0;
    ////
    try {
        ////
        const now = dayjs().format('YYYY-MM-DD HH:mm:ss');
        // 🔍 Check if counter exists
        const [existingRows] = await db.query(
            `SELECT * FROM ad_master_ad_total_view_counter WHERE ad_master_ad_total_v_count_ad_id = ? LIMIT 1`,
            [adIdComes]
        );
        ////
        if (existingRows.length === 0) {
            // ➕ Insert new row
            const [insertResult] = await db.query(
                `INSERT INTO ad_master_ad_total_view_counter 
                    (
                        ad_master_ad_total_v_count_ad_id, ad_master_ad_total_v_count_counter, 
                        ad_master_ad_total_v_count_date_created, ad_master_ad_total_v_count_date_updated, 
                        ad_master_ad_total_v_count_status
                    )
                 VALUES (?, ?, ?, ?, ?)`,
                [adIdComes, 1, now, now, 1]
            );
            ////
            if (insertResult.affectedRows > 0) {
                returnerStatus = 1;
            }
            ////
        } else {
            ////
            const counterId = existingRows[0].ad_master_ad_total_v_count_id;
            // 🔁 Update counter
            const [updateResult] = await db.query(
                `UPDATE ad_master_ad_total_view_counter
                 SET ad_master_ad_total_v_count_counter = ad_master_ad_total_v_count_counter + 1,
                     ad_master_ad_total_v_count_date_updated = ?
                 WHERE ad_master_ad_total_v_count_id = ?`,
                [now, counterId]
            );
            ////
            if (updateResult.affectedRows > 0) {
                returnerStatus = 1;
            }
        }
        ////
        return returnerStatus;
        ////
    } catch (error) {
        logger.error("❌ Error in adViewCounterModelAdCount: " + error);
        return 0;
    }
};

module.exports = adViewCounterModelAdCount;

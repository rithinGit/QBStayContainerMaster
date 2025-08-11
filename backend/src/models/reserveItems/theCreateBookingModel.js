const logger = require('../../extraPackage/logger');
const db = require('../../config/database');

const createBookingPopulateDataDB = async (validatedDataSet,thePriceDataSet) => {
    ////
    const connection = await db.getConnection(); // Get a connection from pool
    ////
    try {
        ////1. Insert into qb_stay_booking_master
        if (!validatedDataSet?.adMasterId) {
            logger.error("The ad master id is not valid "+validatedDataSet?.adMasterId);
            return 2;
        }
        const [masterResult] = await connection.execute(`
            INSERT INTO qb_stay_booking_master (user_id, hotel_id)
            VALUES (?, ?)
        `, [validatedDataSet.userId, validatedDataSet.adMasterId]);
        const bookingMasterId = masterResult.insertId;
        if (!bookingMasterId) {
            logger.error("The booking master id is not valid "+bookingMasterId);
            return 3;
        }
        // 2. Insert into qb_stay_booking_date
        if (!validatedDataSet?.theStartDate || !validatedDataSet?.theEndDate) {
            logger.error("The start date or end date is not valid "+validatedDataSet?.theStartDate+" - "+validatedDataSet?.theEndDate);
            return 4;
        }
        await connection.execute(`
            INSERT INTO qb_stay_booking_date (booking_master_id, start_date, end_date)
            VALUES (?, ?, ?)
        `, [bookingMasterId, validatedDataSet.theStartDate, validatedDataSet.theEndDate]);
        // 3. Insert into qb_stay_booking_guests
        await connection.execute(`
            INSERT INTO qb_stay_booking_guests 
                (booking_master_id, no_of_rooms, adults, children, infants, pets)
            VALUES (?, ?, ?, ?, ?, ?)
        `, [
            bookingMasterId,
            validatedDataSet?.numberOfRooms ?? 1,
            validatedDataSet?.numberOfAdults ?? 1,
            validatedDataSet?.numberOfChildren ?? 0,
            validatedDataSet?.numberOfInfants ?? 0,
            validatedDataSet?.numberOfPets ?? 0
        ]);
        // 4. Insert into qb_stay_booking_payment_method
        if (!validatedDataSet?.paymentMethod) {
            logger.error("The payment method is not valid "+validatedDataSet?.paymentMethod);
            return 5;
        }
        await connection.execute(`
            INSERT INTO qb_stay_booking_payment_method (booking_master_id, payment_type)
            VALUES (?, ?)
        `, [bookingMasterId, validatedDataSet.paymentMethod]);
        // 5. Insert into qb_stay_booking_main_guest
        if (
            !validatedDataSet?.userFirstName || !validatedDataSet?.userLastName ||
            !validatedDataSet?.userEmail || !validatedDataSet?.userPhoneCode || !validatedDataSet?.userPhone
        ) {
            logger.error("The guest data is not valid "+validatedDataSet);
            return 6;
        }
        await connection.execute(`
            INSERT INTO qb_stay_booking_main_guest 
                (booking_master_id, user_firstname, user_lastname, email, phone_code, phone_number)
            VALUES (?, ?, ?, ?, ?, ?)
        `, [
            bookingMasterId,
            validatedDataSet.userFirstName,
            validatedDataSet.userLastName,
            validatedDataSet.userEmail,
            validatedDataSet.userPhoneCode,
            validatedDataSet.userPhone
        ]);
        // 6. Insert into qb_stay_booking_main_pricing
        if (!thePriceDataSet) {
            logger.error("The price data set is not valid "+thePriceDataSet);
            return 7;
        }
        await connection.execute(`
            INSERT INTO qb_stay_booking_main_pricing (
                booking_master_id, single_day_price, no_room_selected, booking_price,
                gst_percentage, gst_price, number_of_nights, platform_fee,
                discount_price, promo_code_price, price_before_tax, price_after_tax
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `, [
            bookingMasterId,
            thePriceDataSet?.singleDayPrice ?? 0,
            thePriceDataSet?.noOfRoomsSelected ?? 1,
            thePriceDataSet?.theBookingPrice ?? 0,
            thePriceDataSet?.theGstPercentage ?? 0,
            thePriceDataSet?.theGstPrice ?? 0,
            thePriceDataSet?.theNumberOfNights ?? 1,
            thePriceDataSet?.thePlatformFee ?? 0,
            thePriceDataSet?.theDiscountPrice ?? 0,
            thePriceDataSet?.thePromoCodePrice ?? 0,
            thePriceDataSet?.totalPriceBeforeTax ?? 0,
            thePriceDataSet?.totalPriceAfterTax ?? 0
        ]);
        // ✅ Commit transaction
        await connection.commit();
        logger.info(`Booking transaction committed successfully. Booking ID: ${bookingMasterId}`);
        return { success: true, bookingId : bookingMasterId };
    } catch (error) {
        // ❌ Rollback on error
        await connection.rollback();
        logger.error(`Booking transaction failed: ${error.message}`, error);
        return { success: false, error: error.message };
    } finally {
        connection.release(); // Always release connection back to the pool
    }
    ////
};

module.exports = createBookingPopulateDataDB;
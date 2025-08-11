const dayjs = require('dayjs');
const logger = require('../../extraPackage/logger');
const bookingPriceManager = require('./bookingPriceManager');
const createBookingPopulateDataDB = require('../../models/reserveItems/theCreateBookingModel');

const theUserIdFromSessionIfAny = async (requestObject) => {
    ////
    if(requestObject?.userId && requestObject?.userId > 0){
        return requestObject?.userId;
    }else{
        return null;
    }
    ////
}

const isGuestBookingOrUserBooking = async (theUserId) => {
    ////
    if(theUserId && theUserId > 0){
        return 0;
    }else{
        return 1;
    }
    ////
}

////Need a validataion for ad master main hold active
const formatedHotelBookingId = async (theAdIdUnqId) => {
    ////Make string first from number
    if(theAdIdUnqId == null || theAdIdUnqId == undefined){
        return 0;
    }
    let theAdIdComes = theAdIdUnqId.toString();
    ////Get everything after the 8th character (i.e., index 8 to the end)
    let theAdUniqueId = theAdIdComes.substr(8);
    ////Get the first 8 characters (i.e., index 0 to 8)
    let adUniqueDate = theAdIdComes.substr(0, 8);
    ////
    if(theAdUniqueId && theAdUniqueId > 0){
        ////
        return theAdUniqueId;
        ////
    }else{
        return 0;
    }
    ////
}

const validateStartEndDate = async (theStartDate, theEndDate) => {
    ////Parse dates using dayjs
    const start = dayjs(theStartDate);
    const end = dayjs(theEndDate);
    const today = dayjs().startOf('day');
    // Check if both are valid dates
    if (!start.isValid() || !end.isValid()) {
        return 2;
    }
    // Start and End should be today or in the future
    if (start.isBefore(today)) {
        return 3;
    }
    if (end.isBefore(today)) {
        return 4;
    }
    // End date should be same as or after start date
    if (end.isBefore(start)) {
        return 5;
    }
    ////
    return 1;
    ////
}

////Need validation with room avaialbility and guests support of that room
const validGuestsAndRoomSelection = async (numberOfRooms, numberOfAdults) => {
    ////
    if(numberOfRooms > 0 && numberOfAdults > 0){
        return 1;
    }else{
        return 0;
    }
    ////
}

const validateUserDetails = async (userFirstName, userLastName, userEmail, userPhoneCode, userPhone) => {
    //// Helper regex for validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const numberRegex = /^\d+$/;
    // First name: 1-30 chars
    if (typeof userFirstName !== 'string' || userFirstName.trim().length < 1 || userFirstName.trim().length > 30) {
        return 2;
    }
    // Last name: optional, but if present must be 1-30 chars
    if (userLastName && (typeof userLastName !== 'string' || userLastName.trim().length < 1 || userLastName.trim().length > 30)) {
        return 3;
    }
    // Email: optional, but if present must be valid
    if (userEmail && !emailRegex.test(userEmail)) {
        return 4;
    }
    // Phone code: required, at least 3 chars
    if (typeof userPhoneCode !== 'string' || userPhoneCode.trim().length < 3) {
        return 5;
    }
    // Phone number: exactly 10 digits, only numbers
    if (typeof userPhone !== 'string' || userPhone.length !== 10 || !numberRegex.test(userPhone)) {
        return 6;
    }
    return 1;
    ////
}

////When offline check validity on online check gateway open
const validatePaymentMethod = async (paymentMethod) => {
    ////
    if(paymentMethod == 1 || paymentMethod == 2){
        return 1;
    }else{
        return 0;
    }
    ////
}

const validateTheBookingData = async (requestObject) => {
    ////Get the request data
    const theUserId    = await theUserIdFromSessionIfAny(requestObject);
    const isGuestBooking = await isGuestBookingOrUserBooking(theUserId);
    if(theUserId || isGuestBooking){}else{
        logger.error("The user is not logged in or guest not allowed "+theUserId+" - "+isGuestBooking);
        return 2;
    }
    ////
    const theAdIdUnqId = requestObject?.theAdId;
    const adMasterId = await formatedHotelBookingId(theAdIdUnqId);
    if(adMasterId > 0){}else{
        logger.error("The ad master id is not valid "+theAdIdUnqId);
        return 3;
    }
    ////
    const theStartDate = requestObject?.theStartDate;
    const theEndDate   = requestObject?.theEndDate;
    const theDatesValid = await validateStartEndDate(theStartDate, theEndDate);
    if(theDatesValid == 1){}else{
        logger.error("The dates are not valid "+theStartDate+" - "+theEndDate);
        return 4;
    }
    ////
    const numberOfRooms = requestObject?.numberOfRooms;
    const numberOfAdults = requestObject?.numberOfAdults;
    const numberOfChildren = requestObject?.numberOfChildren;
    const numberOfInfants = requestObject?.numberOfInfants;
    const numberOfPets = requestObject?.numberOfPets;
    const isGuestRoomValid = await validGuestsAndRoomSelection(numberOfRooms, numberOfAdults);
    if(isGuestRoomValid == 1){}else{
        logger.error("The guests and rooms are not valid "+numberOfRooms+" - "+numberOfAdults);
        return 5;
    }
    ////
    const userFirstName = requestObject?.userFirstName;
    const userLastName  = requestObject?.userLastName;
    const userEmail     = requestObject?.userEmail;
    const userPhoneCode = "+91";//requestObject?.userPhoneCode;
    const userPhone     = requestObject?.userPhone;
    const userInfoValid = await validateUserDetails(userFirstName, userLastName, userEmail, userPhoneCode, userPhone);
    if(userInfoValid == 1){}else{
        logger.error("The user info is not valid "+userFirstName+" - "+userLastName+" - "+userEmail+" - "+userPhoneCode+" - "+userPhone);
        return 6;
    }
    ////
    const paymentMethod = requestObject?.paymentMethod;
    const paymentMethodValid = await validatePaymentMethod(paymentMethod);
    if(paymentMethodValid == 1){}else{
        logger.error("The payment method is not valid "+paymentMethod);
        return 7;
    }
    ////
    const theCreateBookingData = {
        userId: theUserId,
        isGuestBooking: isGuestBooking,
        adMasterId: adMasterId,
        theAdIdUnqId: theAdIdUnqId,
        theStartDate: theStartDate,
        theEndDate: theEndDate,
        numberOfRooms: numberOfRooms,
        numberOfAdults: numberOfAdults,
        numberOfChildren: numberOfChildren,
        numberOfInfants: numberOfInfants,
        numberOfPets: numberOfPets,
        userFirstName: userFirstName,
        userLastName: userLastName,
        userEmail: userEmail,
        userPhoneCode: userPhoneCode,
        userPhone: userPhone,
        paymentMethod: paymentMethod
    };
    ////
    return theCreateBookingData;
    ////
}

const getPriceDataBasedSelection = async (validatedDataSet) => {
    ////
    const thePriceRequestData = {
        adUniqueId: validatedDataSet?.theAdIdUnqId,
        checkin: validatedDataSet?.theStartDate,
        checkout: validatedDataSet?.theEndDate,
        noOfRooms: validatedDataSet?.numberOfRooms,
        noOfAdults: validatedDataSet?.numberOfAdults
    };
    return await bookingPriceManager(thePriceRequestData);
    ////
}

////Create booking entry from here
const createBookingEntryPopulateAllDataToDB = async (validatedDataSet,thePriceDataSet) => {
    ////
    const theCreateEntry = await createBookingPopulateDataDB(validatedDataSet,thePriceDataSet);
    if (
        theCreateEntry &&
        typeof theCreateEntry === 'object' &&
        theCreateEntry?.success &&
        theCreateEntry?.bookingId > 0
    ) {
        return theCreateEntry?.bookingId;
    } else {
        return null;
    }
    ////
}
////

const createBookingEntryHere = async (requestObject) => {
    ////Get the request data and validate first
    try {
        ////
        const validatedDataSet = await validateTheBookingData(requestObject);
        if(
            validatedDataSet && 
            Object.keys(validatedDataSet).length > 0
        ){
            ////Get price data for the ad
            const thePriceDataSet = await getPriceDataBasedSelection(validatedDataSet);
            if(
                thePriceDataSet && 
                Object.keys(thePriceDataSet).length > 0
            ){
                ////The booking data valid and price data validated
                const theBookingStoreId = await createBookingEntryPopulateAllDataToDB(
                    validatedDataSet,
                    thePriceDataSet
                );
                if(theBookingStoreId != null && theBookingStoreId > 0){
                    return {
                        success: true,
                        bookingId: theBookingStoreId
                    };
                }else{
                    return 5;
                }
                ////
            }else{
                return 4;
            }
            ////
        }else{
            return 3;
        }
        ////
    } catch (error) {
        return 2;
    }
    ////
}

module.exports = createBookingEntryHere;
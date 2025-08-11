const dayjs = require('dayjs');
const logger = require('../../extraPackage/logger');
const getAdIdFromUniqueAdIdFromRequest = require('../../utils/getAdIdFromUniqueAdId');
const theAdMasterPriceData = require('../../models/reserveItems/theAdMasterPriceModel');

const theHotelManagerGetHotelWithPrice = async (requestObject) => {
    ////
    const adIdTable = getAdIdFromUniqueAdIdFromRequest(requestObject);
    if(adIdTable && adIdTable > 0){
        ////
        const theMainPrice = await theAdMasterPriceData(adIdTable);
        if(theMainPrice && theMainPrice > 0){
            return theMainPrice;
        }else{
            return 0;
        }
        ////
    }else{
        return 0;
    }
    ////
}

const theGstDeductionPercentage = (mainPrice) => {
    /*
        GST Slabs (based on declared tariff):
        - ₹0 – ₹1000: 0%
        - ₹1001 – ₹7500: 12%
        - Above ₹7500: 18%
    */
    if (mainPrice <= 1000) {
        return 0;
    } else if (mainPrice <= 7500) {
        return 12;
    } else {
        return 18;
    }
}

const theGstPriceCalculated = (theBookingPrice,theGstPercentage) => {
    if(theGstPercentage > 0){
        let theMainPrice = (theBookingPrice * theGstPercentage) / 100;
        return Math.round(theMainPrice * 100) / 100; // keep max 2 decimals
    }else{
        return 0;
    }
};

const thePriceBeforeTaxCalculated = (mainPrice, theDiscount, thePromoCode, thePlatformFee) => {
    ////
    return mainPrice - theDiscount - thePromoCode - thePlatformFee;
    ////
}

const thePriceAfterTaxCalculated = (totalPriceBeforeTax, theGstValueCalulated) => {
    ////
    return totalPriceBeforeTax + theGstValueCalulated;
    ////
}

const calculateNumberOfNightSelection = (checkin, checkout) => {
    ////
    const checkinDate = dayjs(checkin).startOf('day');
    const checkoutDate = dayjs(checkout).startOf('day');
    const today = dayjs().startOf('day');
    // Check if both dates are today or in the future
    if (checkinDate.isBefore(today) || checkoutDate.isBefore(today)) {
        return 0;
    }
    // Check if checkout is before check-in
    if (checkoutDate.isBefore(checkinDate)) {
        return 0;
    }
    // If check-in and check-out are the same day, return 1 night
    if (checkinDate.isSame(checkoutDate, 'day')) {
        return 1;
    }
    // Difference in days
    // let numberOfNights = checkoutDate.diff(checkinDate, 'day');
    // // If same day, count as 1 night
    // if (numberOfNights === 0) {
    //     numberOfNights = 1;
    // }
    // Inclusive count: add 1 to difference
    const numberOfNights = checkoutDate.diff(checkinDate, 'day') + 1;
    ////
    return numberOfNights;
    ////
}

const bookingPriceManager = async (requestData) => {
    ////Get the hotel fisrt
    const mainPrice = await theHotelManagerGetHotelWithPrice(requestData);
    ////Get the request data
    let theReturnData = {
        singleDayPrice : 0,
        noOfRoomsSelected : 0,
        theBookingPrice : 0,
        theGstPercentage : 0,
        theGstPrice : 0,
        theNumberOfNights : 0,
        thePlatformFee : 0,
        theDiscountPrice : 0,
        thePromoCodePrice : 0,
        totalPriceBeforeTax : 0,
        totalPriceAfterTax : 0
    };
    ////
    if(
        mainPrice && mainPrice > 0 && 
        requestData && requestData?.noOfRooms > 0 && 
        requestData?.checkin && requestData?.checkout && 
        requestData?.checkin.length > 4 && requestData?.checkout.length > 4
    ){
        ////
        let noOfRoomsSelected    = parseInt(requestData?.noOfRooms);
        let numberOfNights       = calculateNumberOfNightSelection(requestData?.checkin, requestData?.checkout);
        let theBookingPrice      = mainPrice * noOfRoomsSelected * numberOfNights;
        let theGstPercentage     = theGstDeductionPercentage(theBookingPrice);
        let theGstValueCalulated = theGstPriceCalculated(theBookingPrice,theGstPercentage);
        let totalDiscountPrice   = 100;
        let totalPriceBeforeTax  = thePriceBeforeTaxCalculated(theBookingPrice, totalDiscountPrice, 0, 0);
        let totalPriceAfterAll   = thePriceAfterTaxCalculated(totalPriceBeforeTax, theGstValueCalulated);
        ////
        theReturnData = {
            singleDayPrice : mainPrice,
            noOfRoomsSelected : noOfRoomsSelected,
            theBookingPrice : theBookingPrice,
            theGstPercentage : theGstPercentage,
            theGstPrice : theGstValueCalulated,
            theNumberOfNights : numberOfNights,
            thePlatformFee : 0,
            theDiscountPrice : totalDiscountPrice,
            thePromoCodePrice : 0,
            totalPriceBeforeTax : totalPriceBeforeTax,
            totalPriceAfterTax : totalPriceAfterAll
        };
        ////
    }
    ////
    return theReturnData;
    ////
}

module.exports = bookingPriceManager;
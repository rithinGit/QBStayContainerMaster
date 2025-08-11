export const theReserveSelectionData = (theSelection) => {
    ////
    if(
        theSelection && 
        typeof theSelection === 'object' && 
        Object.keys(theSelection).length > 0 && 
        theSelection?.adults !== undefined && 
        theSelection?.adults > 0 && 
        theSelection?.rooms !== undefined &&
        theSelection?.rooms > 0 && 
        theSelection?.checkin && 
        theSelection?.checkout && 
        theSelection?.checkin.length > 4 &&
        theSelection?.checkout.length > 4
    ){
        ////
        return {
            noOfRooms : theSelection?.rooms || 1,
            noOfAdults : theSelection?.adults || 1,
            checkin : theSelection?.checkin || '',
            checkout : theSelection?.checkout || ''
        };
        ////
    }else{
        return null;
    }
    ////
};
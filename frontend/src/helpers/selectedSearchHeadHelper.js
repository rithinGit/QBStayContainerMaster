import dayjs from "dayjs";

export function theLocationSelectionText(currentSelectedLocation){
    ////
    if(
        currentSelectedLocation?.locationPlace && 
        currentSelectedLocation?.locationPlace.length > 0
    ){
        return currentSelectedLocation.locationPlace;
    }else if(
        currentSelectedLocation?.locationDistrict && 
        Array.isArray(currentSelectedLocation?.locationDistrict) &&
        currentSelectedLocation?.locationDistrict.length > 0
    ){
        ////
        let selectedDistricts = "";
        currentSelectedLocation?.locationDistrict.forEach((district, index) => {
            ////
            if(district?.districtName && district?.districtName.length > 0){
                selectedDistricts += district?.districtName+", ";
            }
            ////
        });
        ////
        return selectedDistricts.slice(0, -2); // Remove the last comma and space
        ////
    }else if(
        currentSelectedLocation?.locationState &&
        currentSelectedLocation?.locationState && 
        currentSelectedLocation?.locationState?.stateName && 
        currentSelectedLocation?.locationState?.stateName.length > 0
    ){
        return currentSelectedLocation?.locationState.stateName;
    }
    return "Search destinations";
    ////
};

export function theSelectedDatesText(currentSelectedDate, type, format = 0) {
    ////
    if (
        currentSelectedDate &&
        Array.isArray(currentSelectedDate) &&
        currentSelectedDate.length > 0
    ) {
        ////
        const formatDate = (date, format) => {
            if (!date) return null;
            switch (format) {
                case 2:
                    return dayjs(date).format('dddd, YYYY'); // e.g., Monday, 2021
                case 1:
                    return dayjs(date).format('MMM D'); // e.g., May 15
                default:
                    return dayjs(date).format('MMM D, YYYY'); // e.g., May 15, 2021
            }
        };
        ////
        if (type === 1 || type === 2) {
            const index = type === 1 ? 0 : currentSelectedDate.length - 1;
            const date = currentSelectedDate[index]?.fullDate;
            return formatDate(date, format);
        } else {
            const selectedDates = currentSelectedDate
                .filter(date => date?.fullDate?.length > 0)
                .map(date => dayjs(date.fullDate).format('D ddd')) // e.g., 24 Tue
                .join(', ');
            ////
            return selectedDates || "Add dates";
        }
        ////
    }
    ////
    if(format == 1 || format == 2){
        if(type == 1 && format == 1){
            return "Start Date";
        }else if(type == 2 && format == 1){
            return "End Date";
        }else{
            return "Please select date.";
        }
    }
    ////
    if(type == 1){
        return "Select Date";
    }else if(type == 2){
        return "Select Date";
    }
    return "Add dates";        
    ////
}

export function howManyNightsSelectedText(currentSelectedDate) {
    ////
    if (
        currentSelectedDate &&
        Array.isArray(currentSelectedDate) &&
        currentSelectedDate.length > 0
    ) {
        if(currentSelectedDate.length == 1){
            return "1 night";
        }else{
            return `${currentSelectedDate.length} nights`;
        }
    }
    return '-';
    ////
}

export function theSelectedGuestsText(currentSelectedGuests, type = 0){
    ////
    if(
        currentSelectedGuests && 
        typeof currentSelectedGuests === "object" &&
        Object.keys(currentSelectedGuests).length > 0 && 
        currentSelectedGuests?.adults !== undefined && 
        currentSelectedGuests?.adults > 0
    ){
        ////
        let selectedGuests = "";
        let guestCount = 0;
        let numberOfRoom = 0;
        ////
        if(currentSelectedGuests?.rooms && currentSelectedGuests?.rooms > 0){
            numberOfRoom = currentSelectedGuests.rooms;
        }
        ////
        if(currentSelectedGuests?.adults && currentSelectedGuests?.adults > 0){
            selectedGuests += `${currentSelectedGuests.adults} Adult${currentSelectedGuests.adults > 1 ? 's' : ''}, `;
            guestCount += currentSelectedGuests.adults;
        }
        ////
        if(currentSelectedGuests?.children && currentSelectedGuests?.children > 0){
            selectedGuests += `${currentSelectedGuests.children} Child${currentSelectedGuests.children > 1 ? 'ren' : ''}, `;
            guestCount += currentSelectedGuests.children;
        }
        ////
        if(currentSelectedGuests?.infants && currentSelectedGuests?.infants > 0){
            selectedGuests += `${currentSelectedGuests.infants} Infant${currentSelectedGuests.infants > 1 ? 's' : ''}, `;
            guestCount += currentSelectedGuests.infants;
        }
        ////
        if(currentSelectedGuests?.pets && currentSelectedGuests?.pets > 0){
            selectedGuests += `${currentSelectedGuests.pets} Pet${currentSelectedGuests.pets > 1 ? 's' : ''}, `;
            guestCount += currentSelectedGuests.pets;
        }
        ////
        if(type == 1){
            if(guestCount == 1){
                return "1 Guest";
            }else{
                return `${guestCount} Guests`;
            }
        }else if(type == 2){
            if(numberOfRoom == 1){
                return "1 Room";
            }else{
                return `${numberOfRoom} Rooms`;
            }
        }else{
            return selectedGuests.slice(0, -2); // Remove the last comma and space
        }
        ////
    }
    ////
    if(type == 1){
        return "Add guests";
    }else if(type == 2){
        return "Add rooms";
    }else{
        return "Add guests";
    }
    ////
}
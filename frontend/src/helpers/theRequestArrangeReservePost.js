import dayjs from 'dayjs';

export const theRequestArrangeReservePost = (
    detailPageData,
    theValidDatesData,
    theValidGuestsData,
    validUserInfoData,
    validPaymentInfoData
) => {
    ////
    try {
        // Extract dates
        const startDate = dayjs(theValidDatesData?.[0]?.fullDate).startOf('day');
        const endDate = dayjs(theValidDatesData?.[theValidDatesData.length - 1]?.fullDate).startOf('day');
        const today = dayjs().startOf('day');
        // Validate ad ID
        const theAdId = detailPageData?.ad_details_hold_main_data?.ad_details_page_ad_id;
        if (!theAdId) return 2;
        // Validate dates
        if (!startDate.isValid() || !endDate.isValid()) return 3;
        if (startDate.isBefore(today) || endDate.isBefore(today)) return 4;
        if (endDate.isBefore(startDate)) return 5;
        // Validate guest counts
        const rooms = theValidGuestsData?.rooms;
        const adults = theValidGuestsData?.adults;
        const children = theValidGuestsData?.children ?? 0;
        const infants = theValidGuestsData?.infants ?? 0;
        const pets = theValidGuestsData?.pets ?? 0;
        //
        if (
            typeof rooms !== 'number' || rooms <= 0 ||
            typeof adults !== 'number' || adults <= 0
        ) return 6;
        // Validate user info
        const firstName = validUserInfoData?.firstName?.trim();
        const lastName = validUserInfoData?.lastName?.trim();
        const email = validUserInfoData?.email?.trim();
        const phone = validUserInfoData?.phone?.trim();
        // Simple email regex and 10-digit phone number check
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const phoneRegex = /^\d{10}$/;
        //
        if (
            !firstName ||
            !lastName ||
            !email ||
            !emailRegex.test(email) ||
            !phone ||
            !phoneRegex.test(phone)
        ) {
            return 7;
        }
        // Optional: You could also validate email/phone formats here
        const paymentMethod = validPaymentInfoData;
        if (!paymentMethod) return 8;
        // If all validations pass, return structured data
        return {
            theAdId: theAdId,
            theStartDate: startDate.format('YYYY-MM-DD'),
            theEndDate: endDate.format('YYYY-MM-DD'),
            numberOfRooms: rooms,
            numberOfAdults: adults,
            numberOfChildren: children,
            numberOfInfants: infants,
            numberOfPets: pets,
            userFirstName: firstName,
            userLastName: lastName,
            userEmail: email,
            userPhone: phone,
            paymentMethod : paymentMethod
        };
    } catch (error) {
        return 9;
    }
    ////
};

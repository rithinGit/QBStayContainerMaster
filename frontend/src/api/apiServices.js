import api from '@/utils/axios';
import serverApi from '@/utils/axiosSSR'; // SSR calls

export const getHomePageDataItems = async (params) => {
    ////
    const isServer = typeof window === 'undefined';
    const theApiInUse = isServer ? serverApi : api;
    ////
    try {
        const res = await theApiInUse.post('/home_page_listing_items', params); // Send params in the body of the POST request
        return { data: res?.data, error: null };
    } catch (error) {
        console.error('Error fetching homepage data:', error);
        return { data: [], error: true };
    }
};

export async function fetchSubCategories(params) {
    try {
        const res = await api.post('/sub_category_based_category', params); // Send params in the body of the POST request
        return { data: res?.data, error: null };
    } catch (error) {
        console.error('Error fetching subcategories data:', error);
        return { data: [], error: true };
    }
}

export async function fetchAttributesDataItem(params) {
    try {
        const res = await api.post('/sub_category_based_filter', params); // Send params in the body of the POST request
        return { data: res?.data, error: null };
    } catch (error) {
        console.error('Error fetching attributes data:', error);
        return { data: [], error: true };
    }
}

export async function getListingPageAdsFilterActivated(params) {
    try {
        const res = await api.post('/listing_result_with_filter_activated', params); // Send params in the body of the POST request
        return { data: res?.data, error: null };
    } catch (error) {
        console.error('Error fetching listing data:', error);
        return { data: [], error: true };
    }
}

export async function getLocationAutoCompleteData(params) {
    try {
        const res = await api.post('/location_search_result', params); // Send params in the body of the POST request
        return { data: res?.data, error: null };
    } catch (error) {
        console.error('Error fetching listing data:', error);
        return { data: [], error: true };
    }
}

export const getDetailPageDataForAd = async (params) => {
    ////
    const isServer = typeof window === 'undefined';
    const theApiInUse = isServer ? serverApi : api;
    ////
    try {
        const res = await theApiInUse.post('/detail_page_data', params); // Send params in the body of the POST request
        return { data: res?.data, error: null };
    } catch (error) {
        console.error('Error fetching homepage data:', error);
        return { data: [], error: true };
    }
};


export const getNearestIconicLocation = async (params) => {
    try {
        const res = await api.post('/the_ad_based_iconic_places', params); // Send params in the body of the POST request
        return { data: res?.data, error: null };
    } catch (error) {
        console.error('Error fetching homepage data:', error);
        return { data: [], error: true };
    }
};

export const loginUserUsingSocialNetwork = async (params) => {
    try {
        const res = await api.post('/authentication_here/login', params); // Send params in the body of the POST request
        return { data: res?.data, error: null };
    } catch (error) {
        console.error('Error fetching homepage data:', error);
        return { data: [], error: true };
    }
};

export const thePriceInfoForBookingData = async (params) => {
    try {
        const res = await api.post('/the_reserve_worker/booking_price', params); // Send params in the body of the POST request
        return { data: res?.data, error: null };
    } catch (error) {
        console.error('Error fetching homepage data:', error);
        return { data: [], error: true };
    }
};

export const completeUserBookingWithData = async (params) => {
    try {
        const res = await api.post('/the_reserve_worker/create_booking', params); // Send params in the body of the POST request
        return { data: res?.data, error: null };
    } catch (error) {
        console.error('Error fetching homepage data:', error);
        return { data: [], error: true };
    }
};

export const getUserCompleteBookingWithFilter = async (params) => {
    try {
        const res = await api.post('/user_bookings_with_filter', params); // Send params in the body of the POST request
        return { data: res?.data, error: null };
    } catch (error) {
        console.error('Error fetching homepage data:', error);
        return { data: [], error: true };
    }
};


export const getTheParmsForTheListingPage = async (params) => {
    ////
    const isServer = typeof window === 'undefined';
    const theApiInUse = isServer ? serverApi : api;
    ////
    try {
        const res = await theApiInUse.post('/listing_page_params_data', params); // Send params in the body of the POST request
        return { data: res?.data, error: null };
    } catch (error) {
        console.error('Error fetching homepage data:', error);
        return { data: [], error: true };
    }
};
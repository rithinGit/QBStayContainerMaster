
const trendingLocationModel = async () => {
    ////
    try {
        ////Get keywords first
        const dataArrayModel = [
            {
                location_name: "Munnar",
                location_image: "munnar",
                location_features: "Tree House | Family Resorts | Honeymoon Cottages Pool Villa | Homestays | Camping",
                location_state_id: 1,
                location_state_name: "Kerala",
                location_district_id: 3,
                location_district_name: "Idukki",
                location_name_short: "Munnar",
                location_lat_long: "10.08648163241643, 77.0612526564523",
                location_view_ad_model: 1,
                location_type_id: 2
            },
            {
                location_name: "Wayanad",
                location_image: "wayanad",
                location_features: "Tree House | Family Resorts | Honeymoon Cottages Pool Villa | Homestays | Camping",
                location_state_id: 1,
                location_state_name: "Kerala",
                location_district_id: 14,
                location_district_name: "Wayanad",
                location_name_short: "Wayanad",
                location_lat_long: "11.70357984356604, 76.08232674798475",
                location_view_ad_model: 2,
                location_type_id: 1
            },
            {
                location_name: "Alappuzha",
                location_image: "alappuzha",
                location_features: "Houseboat | Family Resorts | Honeymoon Cottages Pool Villa | Homestays | Camping",
                location_state_id: 1,
                location_state_name: "Kerala",
                location_district_id: 1,
                location_district_name: "Alappuzha",
                location_name_short: "Alappuzha",
                location_lat_long: "9.49833386093186, 76.33918127962198",
                location_view_ad_model: 2,
                location_type_id: 1
            },
            {
                location_name: "Kochi",
                location_image: "cochin",
                location_features: "Tree House | Family Resorts | Honeymoon Cottages Pool Villa | Homestays | Camping",
                location_state_id: 1,
                location_state_name: "Kerala",
                location_district_id: 2,
                location_district_name: "Ernakulam",
                location_name_short: "Kochi",
                location_lat_long: "9.931627586171077, 76.2672633070217",
                location_view_ad_model: 2,
                location_type_id: 2
            },
            {
                location_name: "Thekkady",
                location_image: "thekkady",
                location_features: "Tree House | Family Resorts | Honeymoon Cottages Pool Villa | Homestays | Camping",
                location_state_id: 1,
                location_state_name: "Kerala",
                location_district_id: 3,
                location_district_name: "Idukki",
                location_name_short: "Thekkady",
                location_lat_long: "9.62097278048985, 77.15340550116092",
                location_view_ad_model: 1,
                location_type_id: 2
            },
            {
                location_name: "Vagamon",
                location_image: "vagamon",
                location_features: "Tree House | Family Resorts | Honeymoon Cottages Pool Villa | Homestays | Camping",
                location_state_id: 1,
                location_state_name: "Kerala",
                location_district_id: 3,
                location_district_name: "Idukki",
                location_name_short: "Vagamon",
                location_lat_long: "9.68682461380177, 76.90537934597266",
                location_view_ad_model: 2,
                location_type_id: 2
            },
            {
                location_name: "Varkala",
                location_image: "varkala",
                location_features: "Tree House | Family Resorts | Honeymoon Cottages Pool Villa | Homestays | Camping",
                location_state_id: 1,
                location_state_name: "Kerala",
                location_district_id: 12,
                location_district_name: "Thiruvananthapuram",
                location_name_short: "Varkala",
                location_lat_long: "8.737727277907732, 76.71642237821467",
                location_view_ad_model: 1,
                location_type_id: 2
            },
            {
                location_name: "kanthalloor",
                location_image: "kanthalloor",
                location_features: "Tree House | Family Resorts | Honeymoon Cottages Pool Villa | Homestays | Camping",
                location_state_id: 1,
                location_state_name: "Kerala",
                location_district_id: 3,
                location_district_name: "Idukki",
                location_name_short: "kanthalloor",
                location_lat_long: "10.213620475037064, 77.19729983588505",
                location_view_ad_model: 2,
                location_type_id: 2
            },
            {
                location_name: "Ooty",
                location_image: "ooty",
                location_features: "Tree House | Family Resorts | Honeymoon Cottages Pool Villa | Homestays | Camping",
                location_state_id: 2,
                location_state_name: "Tamil Nadu",
                location_district_id: 30,
                location_district_name: "Nilgiris",
                location_name_short: "",
                location_lat_long: "11.462273543256275, 76.60290777776984",
                location_view_ad_model: 2,
                location_type_id: 1
            },
            {
                location_name: "Kozhikode",
                location_image: "kozhikode",
                location_features: "Tree House | Family Resorts | Honeymoon Cottages Pool Villa | Homestays | Camping",
                location_state_id: 1,
                location_state_name: "Kerala",
                location_district_id: 8,
                location_district_name: "Kozhikode",
                location_name_short: "Kozhikode",
                location_lat_long: "11.279161557010084, 75.7791304406875",
                location_view_ad_model: 2,
                location_type_id: 1
            },
            {
                location_name: "Idukki",
                location_image: "idukki",
                location_features: "Tree House | Family Resorts | Honeymoon Cottages Pool Villa | Homestays | Camping",
                location_state_id: 1,
                location_state_name: "Kerala",
                location_district_id: 3,
                location_district_name: "Idukki",
                location_name_short: "Idukki",
                location_lat_long: "9.864856009266317, 76.98323849736113",
                location_view_ad_model: 2,
                location_type_id: 1
            },
            {
                location_name: "Athirappilly",
                location_image: "athirapally",
                location_features: "Tree House | Family Resorts | Honeymoon Cottages Pool Villa | Homestays | Camping",
                location_state_id: 1,
                location_state_name: "Kerala",
                location_district_id: 13,
                location_district_name: "Thrissur",
                location_name_short: "Athirappilly",
                location_lat_long: "10.285368021244528, 76.56980885252692",
                location_view_ad_model: 1,
                location_type_id: 2
            },
            {
                location_name: "Nelliampathi",
                location_image: "nelliyampathy",
                location_features: "Tree House | Family Resorts | Honeymoon Cottages Pool Villa | Homestays | Camping",
                location_state_id: 1,
                location_state_name: "Kerala",
                location_district_id: 10,
                location_district_name: "Palakkad",
                location_name_short: "Nelliampathi",
                location_lat_long: "10.535962565007276, 76.69370499193427",
                location_view_ad_model: 1,
                location_type_id: 2
            },
            {
                location_name: "Thrissur",
                location_image: "thrissur",
                location_features: "Tree House | Family Resorts | Honeymoon Cottages Pool Villa | Homestays | Camping",
                location_state_id: 1,
                location_state_name: "Kerala",
                location_district_id: 13,
                location_district_name: "Thrissur",
                location_name_short: "Thrissur",
                location_lat_long: "10.528002479570441, 76.21347079780752",
                location_view_ad_model: 2,
                location_type_id: 1
            }
        ];

        return dataArrayModel;
        ////
    } catch (error) {
        logger.error("Error in trendingLocationModel: " + error);
        return null;
    }
    ////
};

module.exports = trendingLocationModel;
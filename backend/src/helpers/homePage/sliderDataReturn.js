const sliderListingModel = require("../../models/homeListing/SliderListingModel");
const logger = require('../../extraPackage/logger');
const SITE_CONSTANTS = require('../../constants/siteConstants');

const sliderDataReturn = async (typeOfDevice) => {
    ////
    let theSliderDataForReturn = [];
    ////
    try {
        ////
        let sliderDataSet = await sliderListingModel(typeOfDevice);
        ////
        if(sliderDataSet && sliderDataSet.length > 0) {
            ////
            for (const singleSlider of sliderDataSet) {
                ////
                let singleSliderItem = {};
                ////
                singleSliderItem['typeOfSlider'] = singleSlider?.gallery_list_home_page_link_type;
                singleSliderItem['theUniqueIdFull'] = singleSlider?.gallery_list_home_page_link;
                singleSliderItem['theExternalUrl'] = singleSlider?.gallery_list_home_page_external_url;
                singleSliderItem['categoryName'] = singleSlider?.gallery_list_home_page_link;
                singleSliderItem['categoryId'] = singleSlider?.gallery_list_home_page_category;
                ////
                if(typeOfDevice === 1){
                    ////Web device
                    singleSliderItem['imageLocation']   = SITE_CONSTANTS?.IMAGE_URL+'/home_slider/galleryImage/web/'+singleSlider?.gallery_list_home_page_image_name;
                    ////
                }else {
                    ////Mobile device
                    singleSliderItem['imageLocation']   = SITE_CONSTANTS?.IMAGE_URL+'/home_slider/galleryImage/mobile/'+singleSlider?.gallery_list_home_page_image_name;
                    ////
                }
                ////
                theSliderDataForReturn.push(singleSliderItem);
                ////
            }
            ////
        }
        ////
    } catch (error) {
        logger.error("Error in sliderDataReturn: ", error);
    }
    ////
    return theSliderDataForReturn;
    ////
}

module.exports = sliderDataReturn;
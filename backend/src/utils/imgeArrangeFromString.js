const imageFormatFromTheString = async (allImageNames, imageLocation , currentCoverImage)  => {
    ////
    let returnImageArray = [];
    ////
    try {
        // Validate inputs
        if (
            Array.isArray(allImageNames) &&
            typeof imageLocation === 'string' &&
            allImageNames.length > 0 &&
            imageLocation.length > 0
        ) {
            const basePath = imageLocation;
            let adImageDataListArray = [];
            let mainImagePath = null;
            ////
            allImageNames.forEach((imageName) => {
                ////
                if (typeof imageName === 'string' && imageName.length > 0) {
                    const imagePath = `${basePath}/${imageName}`;
                    if (imageName === currentCoverImage) {
                        mainImagePath = imagePath; // Save the main image path
                    } else {
                        adImageDataListArray.push(imagePath); // Add to the array
                    }
                }
                ////
            });
            // Place main image at the start if it exists
            if (mainImagePath) {
                adImageDataListArray.unshift(mainImagePath);
            }
            returnImageArray = adImageDataListArray;
        }
    } catch (error) {
        console.error('Error processing ad image list:', error.message);
    }
    ////
    return returnImageArray;
    ////
}

module.exports = imageFormatFromTheString;
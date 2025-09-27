import { XMarkIcon } from "@heroicons/react/24/outline";

export default function ShareAdLinkModel({theShareModelDataSet,closeTheShareModel}) {
    ////
    const userClickedCopyTheLinkAd = () => {
        navigator.clipboard.writeText(theShareModelDataSet?.theShareLink);
        closeTheShareModel(1);
    }
    ////
    return (
        <>
            <div className="fixed top-0 left-0 w-full h-full z-[100]">
                <div className="absolute top-0 left-0 w-full h-full bg-black opacity-70 pointer-events-none"></div>
                <div className="relative flex items-center justify-center w-full h-full px-[10] md:px-[0]">
                    <div className="md:w-[500] w-full bg-white rounded-3xl shadow-lg z-[101] relative">
                        <div className="flex flex-row w-full items-center justify-center">
                            <div className="w-[150] h-[150] bg-white rounded-full mt-[-75] p-[5]">
                                <img 
                                    src={theShareModelDataSet?.theMainImage}
                                    alt="Ad cover image"
                                    className="w-full h-full object-cover rounded-full border border-gray-200"
                                />
                            </div>
                        </div>
                        <div className="flex flex-col items-center justify-center mt-[20] px-[20]">
                            <span className='font-semibold text-[23px] text-black text-center'>
                                {/* Share with loved ones */}
                                {theShareModelDataSet?.theMainTItle}
                            </span>
                            <span className="font-normal text-[15px] text-gray-600 text-center mt-[15]">
                                Share it with your friends and family —
                                <br/>let them know about this amazing place too!
                            </span>
                        </div>
                        <div className="flex flex-row items-center justify-center mt-[20] px-[20]">
                            <div className="md:bg-gray-50 bg-gray-100 border md:border-gray-200 border-gray-300 rounded-lg w-full flex flex-row items-center justify-center">
                                <span className="font-normal text-gray-600 text-[16px] p-[10]">
                                    {theShareModelDataSet?.theShareLink}
                                </span>
                            </div>
                        </div>
                        <div className="flex flex-row items-center justify-end mt-[20] px-[20] pb-[25]">
                            <div 
                                onClick={() => userClickedCopyTheLinkAd()}
                                className='px-[40] h-[50] bg-[#e62252] rounded-md flex flex-row items-center justify-center
                                transition-transform duration-300 ease-in-out hover:scale-105 hover:shadow-lg cursor-pointer'
                            >
                                <span className='font-medium text-[16px] text-white'>
                                    Copy Link
                                </span>
                            </div>
                        </div>
                        <div 
                            onClick={() => {closeTheShareModel(0)}}
                            className="absolute top-[20] right-[20] w-[45] h-[45] rounded-full border border-gray-200 flex flex-row 
                            items-center justify-center cursor-pointer md:bg-gray-50 bg-gray-200"
                        >
                            <XMarkIcon className="w-[25] h-[25] text-gray-600" />
                        </div>      
                    </div>
                </div>
            </div>
        </>
    );
  }
  
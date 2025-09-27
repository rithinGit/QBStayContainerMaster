'use client'
import { XMarkIcon } from "@heroicons/react/24/outline";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";

export default function QbilaProceedModel({closeTheQbilaModel}) {
    ////
    const closeTheQbilaModelHere = () => {
        ////
        closeTheQbilaModel();
        ////
    }
    ////
    const userClikedQbilaThisAdHere = () => {
        ////##Phone
        window.open("https://wa.me/917306645115?text=hi", "_blank");
        closeTheQbilaModel();
        ////
    }
    ////
    return (
        <>
            <div className="fixed top-0 left-0 w-full h-full z-[100]">
                <div className="absolute top-0 left-0 w-full h-full bg-black opacity-80 pointer-events-none"></div>
                <div className="relative flex items-center justify-center w-full h-full md:px-[0] px-[20]">
                    <div className="md:w-[500] w-full bg-white rounded-4xl shadow-lg z-[101] relative px-[10]">
                        <div className="flex flex-row w-full items-center justify-left">
                            <div className="md:w-[180] md:h-[180] w-[150] h-[150] rounded-full md:mt-[-90] mt-[-100] p-[2]">
                                <DotLottieReact
                                    src="/animations/qbila_icon_ai.lottie"
                                    style={{ width: '100%', height: '100%' }}
                                    loop
                                    autoplay
                                />
                            </div>
                        </div>
                        <div className="flex flex-col items-center justify-center md:mt-[-60] mt-[-18] px-[20]">
                            <span className='font-semibold md:text-[23px] text-[20px] text-black text-center'>
                                QBila - AI Chatbot
                            </span>
                            <span className="font-normal text-[15px] text-gray-600 text-justify mt-[35]">
                                You're being redirected to Qbila — our smart, AI-powered chatbot designed to make hotel and resort bookings effortless on WhatsApp!
                                {/* <br/>
                                <br/>
                                Click Proceed to explore a faster, smarter, and more exciting way to plan your stay with Qbila. */}
                            </span>
                        </div>
                        <div className="flex flex-row items-center justify-end mt-[20] px-[20] pb-[25]">
                            <div 
                                onClick={() => userClikedQbilaThisAdHere()}
                                className='px-[40] h-[50] bg-[#e62252] rounded-md flex flex-row items-center justify-center
                                transition-transform duration-300 ease-in-out hover:scale-105 hover:shadow-lg cursor-pointer'
                            >
                                <span className='font-medium text-[16px] text-white'>
                                    Proceed
                                </span>
                            </div>
                        </div>
                        <div 
                            onClick={() => {closeTheQbilaModelHere()}}
                            className="absolute top-[24] right-[20] w-[45] h-[45] rounded-full border md:border-gray-200 border-gray-300 bg-gray-50 
                            flex flex-row items-center justify-center cursor-pointer"
                        >
                            <XMarkIcon className="w-[25] h-[25] text-gray-600" />
                        </div>      
                    </div>
                </div>
            </div>
        </>
    );
  }
  
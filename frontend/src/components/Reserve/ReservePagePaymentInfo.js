'use client';
import { ShieldExclamationIcon } from "@heroicons/react/24/outline";
import { useEffect, useState } from "react";

export default function ReservePagePaymentInfo({proceedWithIt, setValidPaymentInfoData}) {
    ////
    const [isOnlinePaymentAvailable, setIsOnlinePaymentAvailable] = useState(false);
    const [isQBStayPaymentAvailable, setIsQBStayPaymentAvailable] = useState(true);
    ////
    const [currentSelectedPaymentMethod, setCurrentSelectedPaymentMethod] = useState(0);
    ////
    const [theErrorMessageForPaymentMethod, setTheErrorMessageForPaymentMethod] = useState("");
    ////
    const userSelectedPaymentMethod = (paymentMethod) => {
        ////
        if(paymentMethod == currentSelectedPaymentMethod){
            ////
            setCurrentSelectedPaymentMethod(0);
            ////
        }else{
            ////
            setTheErrorMessageForPaymentMethod("");
            ////
            if(paymentMethod == 1){
                ////
                if(isOnlinePaymentAvailable == true){
                    ////
                    setCurrentSelectedPaymentMethod(paymentMethod);
                    ////
                }else{
                    ////Show error info
                    setTheErrorMessageForPaymentMethod("Online payment is not available.");
                    // Hide it after 4 seconds
                    setTimeout(() => {
                        setTheErrorMessageForPaymentMethod("");
                    }, 4000);
                    ////
                }
                ////
            }
            ////
            if(paymentMethod == 2){
                ////
                if(isQBStayPaymentAvailable == true){
                    ////
                    setCurrentSelectedPaymentMethod(paymentMethod);
                    ////
                }else{
                    ////Show error info
                    setTheErrorMessageForPaymentMethod("Offline payment is not available.");
                    // Hide it after 4 seconds
                    setTimeout(() => {
                        setTheErrorMessageForPaymentMethod("");
                    }, 4000);
                    ////
                }
                ////
            }
            ////
        }
        ////
    };
    ////
    useEffect(() => {
        ////
        if(
            currentSelectedPaymentMethod == 1 || 
            currentSelectedPaymentMethod == 2
        ){
            setValidPaymentInfoData(currentSelectedPaymentMethod);
        }else{
            setValidPaymentInfoData(0);
        }
        ////
    }, [currentSelectedPaymentMethod]);
    ////
    useEffect(() => {
        ////
        if(proceedWithIt > 0){
            ////
            if(currentSelectedPaymentMethod == 0){
                ////
                setTheErrorMessageForPaymentMethod("Please select a payment method.");
                ////
            }
            ////
        }
        ////
    }, [proceedWithIt]);
    ////
    return (
        <>
            <div className="md:px-[0] px-[10] md:pb-[0] pb-[40]">
                <div className="w-full md:mt-[40] mt-[30]" id="PaymentInfoHold">
                    <span className='font-medium text-[20px] text-gray-700'>
                        Payment
                    </span>
                </div>
                <div className="flex flex-row w-full mt-[25] gap-x-[15]">
                    <div 
                        onClick={() => userSelectedPaymentMethod(1)}
                        className={`w-[140] h-[100] border border-gray-200 rounded-xl flex flex-col items-center justify-center relative 
                        cursor-not-allowed hover:bg-gray-100
                        ${currentSelectedPaymentMethod === 1 ? 'bg-gray-50' : 'bg-white'}`}    
                    >
                        <img 
                            className="w-[90]"
                            src="/images/razorpay-icon.svg"
                            alt="Razorpay Image"
                        />
                        <span className="text-[13px] font-normal text-gray-500 mt-[5]">
                            Online Payment
                        </span>
                        {currentSelectedPaymentMethod == 1 && (
                            <div className="absolute top-[5] right-[5] h-[18] w-[18] rounded-full border border-gray-400 flex flex-row items-center justify-center p-[2]">
                                <div className="w-full h-full bg-[#f93f6c] rounded-full"></div>
                            </div>
                        )}
                    </div>
                    <div 
                        onClick={() => userSelectedPaymentMethod(2)}
                        className={`w-[140] h-[100] border border-gray-200 rounded-xl flex flex-col items-center justify-center relative 
                        cursor-pointer hover:bg-gray-100
                        ${currentSelectedPaymentMethod === 2 ? 'bg-gray-50' : 'bg-white'}`}
                    >
                        <img 
                            className="w-[90]"
                            src="/images/main_logo.svg"
                            alt="Main logo Image"
                        />
                        <span className="text-[13px] font-normal text-gray-500 mt-[5]">
                            QB Stay Offline
                        </span>
                        {currentSelectedPaymentMethod == 2 && (
                            <div className="absolute top-[5] right-[5] h-[18] w-[18] rounded-full border border-gray-400 flex flex-row items-center justify-center p-[2]">
                                <div className="w-full h-full bg-[#f93f6c] rounded-full"></div>
                            </div>
                        )}
                    </div>
                </div>
                {theErrorMessageForPaymentMethod != "" && (
                    <div className="flex flex-row w-full mt-[0] gap-x-[30]">
                        <div className="bg-red-100 rounded-md mt-6 py-[10] px-[15] items-center justify-center flex flex-row">
                            <ShieldExclamationIcon className="w-[20] h-[20] text-gray-600" />
                            <span className="ml-[8] text-[14px] font-normal text-gray-600">
                                {theErrorMessageForPaymentMethod}
                            </span>
                        </div>
                    </div>  
                )}
            </div>
            <div className="md:hidden block w-full h-[6] bg-gray-100"></div>
        </>
    );
}
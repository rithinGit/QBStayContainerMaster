'use client';
import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import Script from "next/script";
import { useState } from "react";
import CommonToastManagerError from "../InfoAndError/CommonToastManagerError";
import { socialLoginUsingBackendApi } from "@/helpers/loginConnectAndStore";
import { useAtom } from "jotai";
import { userSessionData } from "@/dataSets/userSessionDataAtom";

export default function GoogleLoginManager({isRegisterOrLoginWindow}) {
    ////
    const [userSessionDataSet, setUserSessionDataSet] = useAtom(userSessionData);
    ////
    const [isGoogleLoginProgress, setIsGoogleLoginProgress] = useState(false);
    const [googleLoaded, setGoogleLoaded] = useState(true);
    ////
    const [showErrrorToastState, setShowErrrorToastState] = useState(false);
    const [theErrorInfoDataSet, setTheErrorInfoDataSet] = useState(null);
    ////
    const showErrorToastHere = (error , message) => {
        ////
        setTheErrorInfoDataSet({error , message});
        ////Show info toast
        setShowErrrorToastState(true);
        // Hide it after 4 seconds
        setTimeout(() => {
            setShowErrrorToastState(false);
        }, 4000);
        ////
    };
    ////
    const startLoginProcessUsingApiCall = async (accessToken) => {
        ////
        setIsGoogleLoginProgress(true);
        ////
        const loginData = await socialLoginUsingBackendApi(
            accessToken,
            1//Google
        );
        ////
        if (
            loginData &&
            typeof loginData === 'object' &&
            loginData !== null &&
            loginData?.theUserData
        ) {
            // Safe to use loginData.theUserData here
            setIsGoogleLoginProgress(false);
            ////
            setUserSessionDataSet(loginData);
            ////
        }else{
            setIsGoogleLoginProgress(false);
            showErrorToastHere('Error' , 'Google login failed.');
        }
        ////
    }
    ////
    const googleLoginStartProcessFromHere = () => {
        ////Is google is on
        const { google } = window;
        ////
        if (google && googleLoaded) {
            ////For one tap google login https
            // google.accounts.id.initialize({
            //     client_id: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID,
            //     callback: (response) => {
            //         console.log("✅ Google token:", response.credential); // DONE
            //     },
            //     use_fedcm_for_prompt: true,
            // });
            // google.accounts.id.prompt(); // No status handling needed
            const client = window.google.accounts.oauth2.initTokenClient({
                client_id: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID,
                scope: 'openid email profile',
                prompt: '', // Can be 'consent' to force account selection
                callback: (response) => {
                    if (response?.access_token) {
                        //console.log('✅ Access Token:', response?.access_token);
                        startLoginProcessUsingApiCall(response?.access_token);
                        // Optionally exchange it on your server
                    } else {
                        showErrorToastHere('Error' , 'Google login disabled');
                    }
                },
            });
            client.requestAccessToken();
            ////
        } else {
            /////
            showErrorToastHere('Error' , 'Google login not available');
        }
        ////
    }
    ////
    return (
        <>
            <Script
                src="https://accounts.google.com/gsi/client"
                strategy="afterInteractive"
                async
                defer
                onLoad={() => {
                    console.log('✅ Google API script loaded');
                    //setGoogleLoaded(true);
                }}
            />
            <div 
                onClick={() => googleLoginStartProcessFromHere()}
                className="w-[340] h-[52] bg-gray-200 rounded-xl flex flex-row items-center justify-center border border-gray-200 cursor-pointer"
            >
                {isGoogleLoginProgress && (
                    <DotLottieReact
                        src="/animations/lottie_button_progress.lottie"
                        style={{ width: '150px', height: '30px'}}
                        loop
                        autoplay
                    />
                )}
                {!isGoogleLoginProgress && (
                    <div className="flex flex-row items-center">
                        <img 
                            src="/images/google_login.svg"
                            alt="Google Icon"
                            className="w-[26] h-[26]"
                        />
                        <span className="text-[14px] font-normal text-gray-600 pl-[10]">
                            {isRegisterOrLoginWindow === 1 ? 'Login' : 'Join'} with Goooogle
                        </span>
                    </div>
                )}
            </div>
            {showErrrorToastState &&
                <CommonToastManagerError info={theErrorInfoDataSet?.error} message={theErrorInfoDataSet?.message} />
            }
        </>
    );
  }
  
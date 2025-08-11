'use client';
import { userSessionData } from "@/dataSets/userSessionDataAtom";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import { useAtom } from "jotai";
import Script from "next/script";
import { useState } from "react";
import CommonToastManagerError from "../InfoAndError/CommonToastManagerError";
import { socialLoginUsingBackendApi } from "@/helpers/loginConnectAndStore";


export default function FacebookLoginManager({isRegisterOrLoginWindow}) {
    ////
    const [userSessionDataSet, setUserSessionDataSet] = useAtom(userSessionData);
    ////
    const [isFacebookLoginProgress, setIsFacebookLoginProgress] = useState(false);
    const [facebookLoaded, setFacebookLoaded] = useState(true);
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
        setIsFacebookLoginProgress(true);
        ////
        const loginData = await socialLoginUsingBackendApi(
            accessToken,
            2//Facebook
        );
        ////
        if (
            loginData &&
            typeof loginData === 'object' &&
            loginData !== null &&
            loginData?.theUserData
        ) {
            // Safe to use loginData.theUserData here
            setIsFacebookLoginProgress(false);
            ////
            setUserSessionDataSet(loginData);
            ////
        }else{
            setIsFacebookLoginProgress(false);
            showErrorToastHere('Error' , 'Facebook login failed.');
        }
        ////
    }
    ////
    const faceBookLoginStartProcessFromHere = () => {
        ////
        if (window.FB && facebookLoaded){
            ////
            window.FB.login(
                (response) => {
                    if (response?.authResponse?.accessToken) {
                        //console.log('✅ Facebook access token:', response.authResponse.accessToken);
                        // You can send to backend here
                        startLoginProcessUsingApiCall(response?.authResponse?.accessToken);
                        // fetch('/api/facebook-login', { ... })
                    } else {
                        showErrorToastHere('Error' , 'Facebook login disabled');
                    }
                },
                { scope: 'email,public_profile' }
            );
            ////
        }else{
            ////
            showErrorToastHere('Error' , 'Facebook login not available');
            ////
        }
        ////
    };
    ////
    return (
        <>
            <Script
                src="https://connect.facebook.net/en_US/sdk.js"
                strategy="afterInteractive"
                onLoad={() => {
                    window.fbAsyncInit = function () {
                        window.FB.init({
                            appId: process.env.NEXT_PUBLIC_FACEBOOK_APP_ID,
                            cookie: true,
                            xfbml: false,
                            version: 'v23.0',
                        });
                        //setFacebookLoaded(true);
                        console.log('✅ FB SDK initialized');
                    };
                }}
            />
            <div 
                onClick={() => faceBookLoginStartProcessFromHere()}
                className="w-[340] h-[52] bg-[#2780f2] rounded-xl flex flex-row items-center justify-center cursor-pointer"
            >
                {isFacebookLoginProgress && (
                    <DotLottieReact
                        src="/animations/lottie_button_progress.lottie"
                        style={{ width: '150px', height: '30px'}}
                        loop
                        autoplay
                    />
                )}
                {!isFacebookLoginProgress && (
                    <div className="flex flex-row items-center">
                        <img 
                            src="/images/facebook_login.svg"
                            alt="Facebook Icon"
                            className="w-[26] h-[26]"
                        />
                        <span className="text-[14px] font-normal text-white pl-[10]">
                            {isRegisterOrLoginWindow === 1 ? 'Login' : 'Join'} with Facebook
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
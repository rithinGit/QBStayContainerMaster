'use client';
import { loginUserUsingSocialNetwork } from '@/api/apiServices';

export async function socialLoginUsingBackendApi(theToken, theProvider) {
    ////
    try {
        ////The request
        const thePostRequest = {
            provider_type : theProvider,
            provider_token: theToken
        };
        let theLoginResponse = await loginUserUsingSocialNetwork(thePostRequest);
        if(theLoginResponse?.data?.success && theLoginResponse?.data?.data){
            ////
            const loginData = theLoginResponse?.data?.data;
            if(
                loginData && loginData?.accessToken && loginData?.accessToken.length > 0 && 
                loginData?.refreshToken && loginData?.refreshToken.length > 0 && 
                loginData?.theUserData && loginData?.theUserData?.userId
            ){
                ////
                return loginData;
                ////
            }else{
                return 4;
            }
            ////
        }else{
            return 3;
        }
        ////
    } catch (error) {
        ////Not needed
        return 2;
        ////
    } finally {
        ////
    }
    ////
}
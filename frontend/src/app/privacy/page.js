import GlobalHeader from '@/components/Header/GlobalHeader';
import GlobalFooter from '@/components/Footer/GlobalFooter';

export const metadata = {
    title: 'Home',
    description: 'Welcome to QuickBzar - your trusted source for local listings and deals.',
    keywords: ['QuickBzar', 'home', 'marketplace', 'local deals', 'buy sell'],
};

export default async function ContatPage() {
    ////
    return (
        <>
            <div className='flex flex-row justify-center'>
                <div className='lg:w-[1240px] md:w-[768px]'>
                    <GlobalHeader viewType={2} />
                    <div className='w-full min-h-[500px]'>
                        <div className="flex flex-col mt-[120px] justify-center px-[20px]">
                            <span className="text-[36px] font-semibold text-gray-800">
                                Privacy Policy
                            </span>
                            <span className="text-[15px] font-normal text-gray-600 mt-[8px]">
                                Last updated: May 25, 2023
                            </span>
                        </div>
                        <div className='flex flex-row px-[20px]'>
                            <div className='w-[800px]'>
                                <div className="flex flex-col mt-[45] justify-center">
                                    <span className="text-[26px] font-medium text-gray-800">
                                        Introduction
                                    </span>
                                    <span className="text-[16px] font-light text-gray-800 mt-[15] text-justify">
                                        Welcome to www.Quickbzar.com that provides a collection of online resources which include classified advertisements and corresponding mobile 
                                        application of the platform. Listed below are the terms and conditions that need to be followed for accessing this site. 
                                        For accessing Quickbzar(QB)(QB) either through the website or any other electronic device, you acknowledge, accept and agree to the 
                                        following terms. You understand and agree that you are solely responsible for reviewing these Terms from time to time and if you have not satisfied 
                                        or unhappy with any of these terms or guidelines, you can discontinue the services provided by Quickbzar(QB). The corresponding term will be 
                                        notified and updated later. Our terms are effective once you have login in to the Quickbzar(QB). Further on accepting these terms, you are 
                                        also agreeing to the listings by the Privacy Police and Listing Policy.
                                    </span>
                                </div>
                                <div className="flex flex-col mt-[45] justify-center">
                                    <span className="text-[26px] font-medium text-gray-800">
                                        Using Quickbzar(QB)
                                    </span>
                                    <span className="text-[16px] font-light text-gray-800 mt-[15] text-justify">
                                        www.Quickbzar.com is an Indian online marketplace and classified advertising platform.Our aim is to empower every person in the country to independently 
                                        connect with buyers and sellers online. We strive to have a positive impact on customers, employees, small businesses, the economy, and communities. 
                                        Our prime moto is to allow our users who agrees with the terms to offer, sell, and buy products and services listed in the platform. You can be able to 
                                        conduct payment and other transactions through the platform, but Quickbzar(QB) have no liability and control over such transactions. That means you have 
                                        to use the services and platform at your own risk.You further agree and understand that we do not authenticate, market or promote any of the listings, 
                                        postings or information, or engage in the distribution of any of the goods and/ or services, you have posted, listed or provided information about on 
                                        our site. Upon interacting with other user’s , we strongly recommend to practice judgment and common sense before committing to or complete intended 
                                        sale, purchase of any goods or services or exchange of information.

                                    </span>
                                </div>
                            </div>
                            <div className='w-[350px] ml-[50px] h-[350px] sticky top-[30] self-start'>
                                <div className="flex flex-col">
                                    <span className="text-[20] font-medium text-gray-800">
                                        Table of Contents
                                    </span>
                                    <span className="text-[20] font-normal text-gray-800 mt-[25px] underline">
                                        1. What personal data is collected and how it is used
                                    </span>
                                    <span className="text-[20] font-normal text-gray-800 mt-[25px] underline">
                                        2. What we do with your personal data and how it is used
                                    </span>
                                </div>
                                <div className='w-full border-b border-gray-100 mt-[25px]'></div>
                                <div className='mt-[25] flex flex-row justify-end'>
                                    <span className='text-[14px] font-medium text-gray-800'>
                                        Back to top
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <GlobalFooter/>
        </>
    );
}

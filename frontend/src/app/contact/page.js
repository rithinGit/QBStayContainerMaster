import GlobalHeader from '@/components/Header/GlobalHeader';
import GlobalFooter from '@/components/Footer/GlobalFooter';
import { ChatBubbleLeftRightIcon, EnvelopeIcon, MapPinIcon, PhoneIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';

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
                <div className='lg:w-[1240] md:w-[768] w-full'>
                    <GlobalHeader viewType={2}/>
                    <div className='w-full min-h-[500] md:px-[20] px-[10]'>
                        <div className="flex flex-col md:mt-[120] mt-[50] justify-center items-center">
                            <span className="text-[32px] font-semibold text-gray-800">
                                Talk to our experts
                            </span>
                            <span className="text-[15px] font-normal text-gray-600 mt-[8] md:px-[0] px-[10] text-center">
                                Have questions about pricing,availability, or how we can help? We'd love to hear from you!
                            </span>
                        </div>
                        <div className="grid md:grid-cols-4 gap-4 md:mt-[60] mt-[40]">
                            <div className="border-1 md:md:border-[#f0f0f0] border-gray-200 rounded-xl px-[20] pb-[20] bg-gray-50">
                                <div className='w-[50] h-[50] border border-gray-100 bg-gray-50 rounded-lg mt-[20] shadow-md flex flex-row justify-center items-center'>
                                    <MapPinIcon className="w-[25] h-[25] text-gray-600" />
                                </div>
                                <div className='md:mt-[50] mt-[30] flex flex-row'>
                                    <span className='font-medium text-[15px] text-gray-800'>
                                        Reach us
                                    </span>
                                </div>
                                <div className='mt-[10] flex flex-row'>
                                    <span className='font-normal text-[14px] text-gray-500'>
                                        Visit our kochi office HQ
                                    </span>
                                </div>
                                <div className='mt-[25] flex flex-row'>
                                    <Link href="https://share.google/sLwIeQ8UmjgV1zG8w" target="_blank">
                                        <span className='font-medium md:text-[14px] text-[16px] text-gray-800 underline cursor-pointer'>
                                            View on Google Maps
                                        </span>
                                    </Link>
                                </div>
                            </div>
                            <div className="border-1 md:border-[#f0f0f0] border-gray-200 rounded-xl px-[20] pb-[20] bg-gray-50">
                                <div className='w-[50] h-[50] border border-gray-100 bg-gray-50 rounded-lg mt-[20] shadow-md flex flex-row justify-center items-center'>
                                    <ChatBubbleLeftRightIcon className="w-[25] h-[25] text-gray-600" />
                                </div>
                                <div className='md:mt-[50] mt-[30] flex flex-row'>
                                    <span className='font-medium text-[15px] text-gray-800'>
                                        Chat to support
                                    </span>
                                </div>
                                <div className='mt-[10] flex flex-row'>
                                    <span className='font-normal text-[14px] text-gray-500'>
                                        We're here to help
                                    </span>
                                </div>
                                <div className='mt-[25] flex flex-row'>
                                    <Link href="https://wa.me/918590922465" target="_blank">
                                        <span className='font-medium md:text-[14px] text-[16px] text-gray-800 underline cursor-pointer'>
                                            +91 8590922465
                                        </span>
                                    </Link>
                                </div>
                            </div>
                            <div className="border-1 md:border-[#f0f0f0] border-gray-200 rounded-xl px-[20] pb-[20] bg-gray-50">
                                <div className='w-[50] h-[50] border border-gray-100 bg-gray-50 rounded-lg mt-[20] shadow-md flex flex-row justify-center items-center'>
                                    <EnvelopeIcon className="w-[25] h-[25] text-gray-600" />
                                </div>
                                <div className='md:mt-[50] mt-[30] flex flex-row'>
                                    <span className='font-medium text-[15px] text-gray-800'>
                                        Mail to support
                                    </span>
                                </div>
                                <div className='mt-[10] flex flex-row'>
                                    <span className='font-normal text-[14px] text-gray-500'>
                                        We love to hear from you
                                    </span>
                                </div>
                                <div className='mt-[25] flex flex-row'>
                                    <Link href="mailto: support@quickbzar.in" target="_blank">
                                        <span className='font-medium md:text-[14px] text-[16px] text-gray-800 underline cursor-pointer'>
                                            support@quickbzar.in
                                        </span>
                                    </Link>
                                </div>
                            </div>
                            <div className="border-1 md:border-[#f0f0f0] border-gray-200 rounded-xl px-[20] pb-[20] bg-gray-50">
                                <div className='w-[50] h-[50] border border-gray-100 bg-gray-50 rounded-lg mt-[20] shadow-md flex flex-row justify-center items-center'>
                                    <PhoneIcon className="w-[25] h-[25] text-gray-600" />
                                </div>
                                <div className='md:mt-[50] mt-[30] flex flex-row'>
                                    <span className='font-medium text-[15px] text-gray-800'>
                                        Call us
                                    </span>
                                </div>
                                <div className='mt-[10] flex flex-row'>
                                    <span className='font-normal text-[14px] text-gray-500'>
                                        Mon - Sun from 9am to 6pm
                                    </span>
                                </div>
                                <div className='mt-[25] flex flex-row'>
                                    <Link href="tel: +91 8590922465" target="_blank">
                                        <span className='font-medium md:text-[14px] text-[16px] text-gray-800 underline cursor-pointer'>
                                            +91 8590922465
                                        </span>
                                    </Link>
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

import Link from "next/link";

export default function GlobalFooter() {
    return (
        <>
            <div className="flex flex-row justify-center w-full mt-[60] md:mt-[100]">
                <div className='lg:w-[1200] md:w-[768] w-full px-[10]'>
                    <div className="flex md:flex-row flex-wrap justify-between border-t-1 md:border-gray-100 border-gray-200 pt-[30] md:pt-[40]">
                        <div className="md:pb-[0] pb-[40]">
                            <div className="w-[150] mt-[6]">
                                <img src="/images/main_logo.svg" alt="QbStay Footer Logo"/>
                            </div>
                            <div className="mt-[20] md:max-w-[450]">
                                <span className="text-sm font-normal text-gray-500 text-justify">
                                    QB is an Indian online marketplace and classified advertising platform. 
                                    Our aim is to empower every person in the country to independently connect with buyers and sellers online.
                                </span>
                            </div>
                            <div className="mt-[20]">
                                <span className="text-sm font-normal text-gray-500">
                                    Build with 
                                    <span className="text-[#f93f6c]"> Love</span> from 
                                    <span className="text-gray-700"> Kannur</span> and 
                                    <span className="text-gray-700"> Kochi</span>
                                </span>
                            </div>
                            {/* <div className="mt-[30] flex flex-row">
                                <img className="w-[18] h-[18] mt-[1]" src="/images/calling.png" alt="Call icon"/>
                                <span className="text-sm font-medium text-gray-600 pl-[8]">
                                    +91 8590922465
                                </span>
                            </div>
                            <div className="mt-[20] flex flex-row">
                                <img className="w-[18] h-[18] mt-[1]" src="/images/mail.png" alt="Mail icon"/>
                                <span className="text-sm font-medium text-gray-600 pl-[8]">
                                    support@quickbzar.in
                                </span>
                            </div>
                            <div className="mt-[20] flex flex-row">
                                <img className="w-[18] h-[18] mt-[1]" src="/images/map.png" alt="Map icon"/>
                                <span className="text-sm font-medium text-gray-600 pl-[8]">
                                    3rd Floor, Bakkatt Tower<br/>
                                    <span className="leading-[2]">
                                        Vennala, Kochi 682028
                                    </span>
                                </span>
                            </div> */}
                        </div>
                        <div className="">
                            <div className="">
                                <span className="text-sm font-medium text-black">
                                    Company
                                </span>
                            </div>
                            <div className="mt-[13]">
                                <Link href="/about">
                                    <span className="text-sm font-normal text-gray-500 hover:text-gray-800 hover:underline hover:font-semibold cursor-pointer">
                                        About
                                    </span>
                                </Link>
                            </div>
                            <div className="mt-[10]">
                                <span className="text-sm font-normal text-gray-500 hover:text-gray-800 hover:underline hover:font-semibold cursor-not-allowed">
                                    Career
                                </span>
                            </div>
                            <div className="mt-[10]">
                                <Link href="/contact">
                                    <span className="text-sm font-normal text-gray-500 hover:text-gray-800 hover:underline hover:font-semibold cursor-pointer">
                                        Contact
                                    </span>
                                </Link>
                            </div>
                        </div>
                        <div className="">
                            <div className="">
                                <span className="text-sm font-medium text-black">
                                    Qb Stay
                                </span>
                            </div>
                            <div className="mt-[13]">
                                <span className="text-sm font-normal text-gray-500 hover:text-gray-800 hover:underline hover:font-semibold cursor-not-allowed">
                                    Help Center
                                </span>
                            </div>
                            <div className="mt-[10]">
                                <Link href="/terms">
                                    <span className="text-sm font-normal text-gray-500 hover:text-gray-800 hover:underline hover:font-semibold cursor-pointer">
                                        Terms of use
                                    </span>
                                </Link>
                            </div>
                            <div className="mt-[10]">
                                <Link href="/privacy">
                                    <span className="text-sm font-normal text-gray-500 hover:text-gray-800 hover:underline hover:font-semibold cursor-pointer">
                                        Privacy Policy
                                    </span>
                                </Link>
                            </div>
                        </div>
                        <div className="flex flex-col">
                            <div className="">
                                <span className="text-sm font-medium text-black">
                                   Download
                                </span>
                            </div>
                            <div className="mt-[15]">
                                <img 
                                    className="w-[124]"
                                    src="/images/get_it_ios.svg"
                                    alt="Get It On Ios Icon"
                                />
                            </div>
                            <div className="mt-[10]">
                                <img 
                                    className="w-[124]"
                                    src="/images/get_it_google.png"
                                    alt="Get It On Google Icon"
                                />
                            </div>
                        </div>
                    </div>
                    <div className="w-full h-[70] border-t-1 border-gray-100 mt-[40] md:mt-[50]">
                        <div className="w-full h-full flex flex-row items-center justify-between">
                            <div className="flex-1">
                                <span className="hidden md:block font-normal text-xs text-gray-700">
                                    © 2019-2025 QBSTAY. All rights reserved
                                </span>
                                <span className="block md:hidden font-medium text-xs text-gray-700">
                                    © 2019-2025 QBSTAY
                                </span>
                            </div>
                            <div className="">
                                <div className="flex flex-row items-center justify-center gap-x-[20]">
                                    <img 
                                        className="w-[25] h-[25]"
                                        src="/images/twitter.svg"
                                        alt="Twitter Icon"
                                    />
                                    <img 
                                        className="w-[25] h-[25]"
                                        src="/images/facebook.svg"
                                        alt="Facebook Icon"
                                    />
                                    <img 
                                        className="w-[25] h-[25]"
                                        src="/images/instagram.svg"
                                        alt="Instagram Icon"
                                    />
                                    
                                    <img 
                                        className="w-[25] h-[25]"
                                        src="/images/youtube.svg"
                                        alt="Youtube Icon"
                                    />
                                    <img 
                                        className="w-[25] h-[25]"
                                        src="/images/linkedin.svg"
                                        alt="Linkedin Icon"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
  }
  
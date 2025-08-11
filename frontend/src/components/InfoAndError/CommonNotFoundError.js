import Link from 'next/link';

export default function CommonNotFoundError() {
    return (
        <>
            <div className="w-full h-[700] flex flex row justify-center items-center">
                
                <div className="w-[350] h-[350] mt-[50]">
                    <img src="/images/404_image.png" alt="404" className="w-full" />
                </div>

                <div className="h-[350] mt-[60] pl-[40]">
                    <div className="">
                        <span className="text-2xl font-light text-gray-800">Error 404</span>
                    </div>
                    <div className="border-b border-black w-[60]"></div>
                    <div className="mt-[20]">
                        <span className="text-[60px] font-medium text-gray-800">
                            there is
                        </span>
                    </div>
                    <div className="mt-[-20]">
                        <span className="text-[60px] font-medium text-gray-800">
                            light in here too.
                        </span>
                    </div>
                    <div className="mt-[10]">
                        <span className="text-base font-normal text-gray-600">
                            But the page is misssing or you assessed the link incorrectly.
                        </span>
                    </div>
                    <Link href="/home">
                        <div className="mt-[20] flex flex-row items-center justify-center w-[150] bg-[#e62252] py-[10] rounded-md cursor-pointer">
                            <span className="text-base font-normal text-white">
                                Go Home
                            </span>
                            <div className="">
                                <img 
                                    src="/images/arrow_right.png" 
                                    alt="arrow" 
                                    className="w-[15] h-[15] ml-[10] invert brightness-400"
                                />
                            </div>
                        </div>
                    </Link>
                </div>
        
            </div>
        </>
    );
  }
  
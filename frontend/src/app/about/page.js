import GlobalHeader from '@/components/Header/GlobalHeader';
import GlobalFooter from '@/components/Footer/GlobalFooter';
import { ArrowUpRightIcon } from '@heroicons/react/24/outline';
import AboutUsAnimationTech from '@/components/AboutUs/AboutUsAnimationTech';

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
                <div className='lg:w-[1240] md:w-[768]'>
                    <GlobalHeader viewType={2}/>
                    <div className='w-full min-h-[500] px-[20] pb-[40]'>
                        <div className="flex flex-col mt-[100]">
                            <span className="text-[32px] font-medium">
                                <span className='text-gray-800'>Discover our</span>
                                <span className='text-gray-400'> QB Stay</span>
                            </span>
                            <span className="text-[14px] font-normal text-gray-500 mt-[8]">
                                Unleash the full potential of your property with our user-friendly platform, 
                                <br></br>where you can list, sell, and rent your properties with ease.
                            </span>
                        </div>
                        <div className='flex flex-row mt-[60]'>
                            <div className='w-[750] h-[350]'>
                                <img
                                    src="https://media.licdn.com/dms/image/v2/D4E22AQFlD73bIVZyuQ/feedshare-shrink_2048_1536/B4EZP39pGDHEAs-/0/1735031956258?e=1757548800&v=beta&t=S3rvTHH5ts7qts3kW_qQ3eGEBJqbulIQs0vWUCET52w"
                                    alt="Ad cover image"
                                    className="w-[750] h-[350] object-cover rounded-3xl"
                                />
                            </div>
                            <div className='ml-[30] w-[420] h-[350]'>
                                <img
                                    src="https://media.licdn.com/dms/image/v2/D4E22AQHc1CM2GQPXbg/feedshare-shrink_2048_1536/B4EZP39pGSHgAs-/0/1735031956363?e=1757548800&v=beta&t=N0FlAYP4b3NgGY3UoplT1C17ZnuzR4JzQcIPTGdG9us"
                                    alt="Ad cover image"
                                    className="w-[420] h-[350] object-cover rounded-3xl"
                                />
                            </div>
                        </div>
                        <div className='flex flex-row mt-[100] justify-between'>
                            <div className='flex-1'>
                                <div className="flex flex-col">
                                    <span className="text-[32px] font-medium">
                                        <span className='text-gray-800'>The Faces of</span>
                                        <span className='text-gray-400'> Innovation</span>
                                    </span>
                                    <span className="text-[14px] font-normal text-gray-500 mt-[8]">
                                        Levarage the full potential of your property with our user-friendly platform,
                                        <br></br>where you can list, sell, and rent your properties with ease.
                                    </span>
                                </div>
                            </div>
                            {/* <div className='pt-[31]'>
                                <div className='px-[30] h-[40] bg-[#e62252] rounded-lg flex flex-row items-center justify-center'>
                                    <span className='font-normal text-[14px] text-white'>
                                        View all
                                    </span>
                                </div>
                            </div> */}
                        </div>
                        <div className="grid grid-cols-3 gap-[30] mt-[60]">
                            <div className="">
                                <img 
                                    src='/images/u1.jpg'
                                    alt='user'
                                    className='w-full h-[380] object-cover rounded-xl'
                                />
                                <div className='flex flex-row justify-between'>
                                    <div className='flex-1'>
                                        <div className='flex flex-col mt-[10]'>
                                            <span className='font-medium text-[26px] text-gray-800'>
                                                Ramees M
                                            </span>
                                            <span className='font-normal text-[16px] text-gray-600'>
                                                Founder, Designer
                                            </span>
                                        </div>
                                    </div>
                                    <div className='w-[50] h-[50] rounded-full bg-[#ebf2fc] mt-[16] flex flex-row justify-center items-center'>
                                        <ArrowUpRightIcon className="w-[23] h-[23] text-gray-600" />
                                    </div>
                                </div>
                            </div>
                            <div className="">
                                <img 
                                    src='/images/u2.jpg'
                                    alt='user'
                                    className='w-full h-[380] object-cover rounded-xl'
                                />
                                <div className='flex flex-row justify-between'>
                                    <div className='flex-1'>
                                        <div className='flex flex-col mt-[10]'>
                                            <span className='font-medium text-[26px] text-gray-800'>
                                                Rithin K
                                            </span>
                                            <span className='font-normal text-[16px] text-gray-600'>
                                                Founder, Full Stack Developer
                                            </span>
                                        </div>
                                    </div>
                                    <div className='w-[50] h-[50] rounded-full bg-[#ebf2fc] mt-[16] flex flex-row justify-center items-center'>
                                        <ArrowUpRightIcon className="w-[23] h-[23] text-gray-600" />
                                    </div>
                                </div>
                            </div>
                            <div className="">
                                <img 
                                    src='/images/u3.png'
                                    alt='user'
                                    className='w-full h-[380] object-cover rounded-xl'
                                />
                                <div className='flex flex-row justify-between'>
                                    <div className='flex-1'>
                                        <div className='flex flex-col mt-[10]'>
                                            <span className='font-medium text-[26px] text-gray-800'>
                                                Aswathi M
                                            </span>
                                            <span className='font-normal text-[16px] text-gray-600'>
                                                SEO
                                            </span>
                                        </div>
                                    </div>
                                    <div className='w-[50] h-[50] rounded-full bg-[#ebf2fc] mt-[16] flex flex-row justify-center items-center'>
                                        <ArrowUpRightIcon className="w-[23] h-[23] text-gray-600" />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className='flex flex-row mt-[100] justify-between'>
                            <div className='flex-1'>
                                <div className="flex flex-col">
                                    <span className="text-[32px] font-medium">
                                        <span className='text-gray-800'>Loved by</span>
                                        <span className='text-gray-400'> teams</span>
                                        <span className='text-gray-800'> around</span>
                                    </span>
                                    <span className="text-[32px] font-medium">
                                        <span className='text-gray-800'> the world</span>
                                    </span>
                                </div>
                            </div>
                            <div className='pt-[31]'>
                                <div className='px-[30] h-[40] bg-[#e62252] rounded-xl flex flex-row items-center justify-center'>
                                    <span className='font-normal text-[14px] text-white'>
                                        More Reviews
                                    </span>
                                </div>
                            </div>
                        </div>
                        <div className="grid grid-cols-3 gap-[30] mt-[60]">
                            <div className="bg-[#f9f9f9] pb-[30] rounded-xl">
                                <div className='w-full mt-[10]'>
                                    <div className="h-[30] flex flex-row gap-x-[4] flex flex-row items-center px-[20] pt-[20]">
                                        <div className="w-[10px] h-[10px] bg-[#f93f6c] rounded-full"></div>
                                        <div className="w-[10px] h-[10px] bg-[#f93f6c] rounded-full"></div>
                                        <div className="w-[10px] h-[10px] bg-[#f93f6c] rounded-full"></div>
                                        <div className="w-[10px] h-[10px] bg-[#f93f6c] rounded-full"></div>
                                        <div className="w-[10px] h-[10px] bg-[#f93f6c] rounded-full"></div>
                                    </div>
                                </div>
                                <div className='w-full mt-[25] px-[20]'>
                                    <span className='font-medium text-[22px] text-gray-800'>
                                        Impeccable Service and Spotless Rooms!
                                    </span>
                                </div>
                                <div className='w-full mt-[20] px-[20]'>
                                    <span className="font-normal text-[15px] text-gray-600 line-clamp-8 leading-[25px]">
                                        I stayed at this hotel for a 3-day business trip and couldn’t be more pleased. The room was spotless, the Wi-Fi was fast and reliable, 
                                        and the desk setup was ideal for working late. The front desk was efficient and check-in took under 5 minutes. Bonus points for the early 
                                        breakfast options—I had hot coffee and a full meal before heading to my 7 AM meetings. Highly recommended for professionals on the go.
                                    </span>
                                </div>
                                <div className='flex flex-row mt-[30] px-[20]'>
                                    <div className=''>
                                        <img 
                                            src='/images/u3.png'
                                            alt='user'
                                            className='w-[50] h-[50] object-cover rounded-lg'
                                        />
                                    </div>
                                    <div className='flex-1'>
                                        <div className='flex flex-col ml-[10]'>
                                            <span className='font-medium text-[16px] text-gray-800'>
                                                Meetha Rajan
                                            </span>
                                            <span className='font-normal text-[14px] text-gray-600'>
                                                SEO
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="bg-[#f9f9f9] pb-[30] rounded-xl">
                                <div className='w-full mt-[10]'>
                                    <div className="h-[30] flex flex-row gap-x-[4] flex flex-row items-center px-[20] pt-[20]">
                                        <div className="w-[10px] h-[10px] bg-[#f93f6c] rounded-full"></div>
                                        <div className="w-[10px] h-[10px] bg-[#f93f6c] rounded-full"></div>
                                        <div className="w-[10px] h-[10px] bg-[#f93f6c] rounded-full"></div>
                                        <div className="w-[10px] h-[10px] bg-[#f93f6c] rounded-full"></div>
                                        <div className="w-[10px] h-[10px] bg-[#f93f6c] rounded-full"></div>
                                    </div>
                                </div>
                                <div className='w-full mt-[25] px-[20]'>
                                    <span className='font-medium text-[22px] text-gray-800'>
                                        Romantic Getaway – Glowing Review
                                    </span>
                                </div>
                                <div className='w-full mt-[20] px-[20]'>
                                    <span className="font-normal text-[15px] text-gray-600 line-clamp-8 leading-[25px]">
                                        My partner and I came here to celebrate our anniversary and we were blown away! The staff surprised us with a complimentary bottle of wine and room upgrade. The decor was charming, the view from our balcony was breathtaking, and the spa treatments were heavenly. It felt like a dream getaway—romantic, relaxing, and completely worth it.
                                    </span>
                                </div>
                                <div className='flex flex-row mt-[30] px-[20]'>
                                    <div className=''>
                                        <img 
                                            src='/images/u1.jpg'
                                            alt='user'
                                            className='w-[50] h-[50] object-cover rounded-lg'
                                        />
                                    </div>
                                    <div className='flex-1'>
                                        <div className='flex flex-col ml-[10]'>
                                            <span className='font-medium text-[16px] text-gray-800'>
                                                Max Velocity
                                            </span>
                                            <span className='font-normal text-[14px] text-gray-600'>
                                                Manager
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="bg-[#f9f9f9] pb-[30] rounded-xl">
                                <div className='w-full mt-[10]'>
                                    <div className="h-[30] flex flex-row gap-x-[4] flex flex-row items-center px-[20] pt-[20]">
                                        <div className="w-[10px] h-[10px] bg-[#f93f6c] rounded-full"></div>
                                        <div className="w-[10px] h-[10px] bg-[#f93f6c] rounded-full"></div>
                                        <div className="w-[10px] h-[10px] bg-[#f93f6c] rounded-full"></div>
                                        <div className="w-[10px] h-[10px] bg-[#f93f6c] rounded-full"></div>
                                        <div className="w-[10px] h-[10px] bg-[#f93f6c] rounded-full"></div>
                                        {/* <div className="w-[10px] h-[10px] bg-gray-200 rounded-full"></div> */}
                                    </div>
                                </div>
                                <div className='w-full mt-[25] px-[20]'>
                                    <span className='font-medium text-[22px] text-gray-800'>
                                        Surprisingly Great for the Price!
                                    </span>
                                </div>
                                <div className='w-full mt-[20] px-[20]'>
                                    <span className="font-normal text-[15px] text-gray-600 line-clamp-8 leading-[25px]">
                                        I booked this hotel last-minute and didn’t expect much, but it exceeded my expectations. The room was comfortable, modern, and had all the essentials. The breakfast buffet had good variety, and the location was perfect for exploring nearby shops and restaurants. You really get great value here.
                                    </span>
                                </div>
                                <div className='flex flex-row mt-[30] px-[20]'>
                                    <div className=''>
                                        <img 
                                            src='/images/u2.jpg'
                                            alt='user'
                                            className='w-[50] h-[50] object-cover rounded-lg'
                                        />
                                    </div>
                                    <div className='flex-1'>
                                        <div className='flex flex-col ml-[10]'>
                                            <span className='font-medium text-[16px] text-gray-800'>
                                                Jack Maracity
                                            </span>
                                            <span className='font-normal text-[14px] text-gray-600'>
                                                Engineer
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className='flex flex-row mt-[100] justify-between'>
                            <div className='flex-1'>
                                <div className="flex flex-col">
                                    <span className="text-[32px] font-medium">
                                        <span className='text-gray-800'>Fueled by</span>
                                        <span className='text-gray-400'> Armaan</span>
                                        <span className='text-gray-800'> core</span>
                                    </span>
                                    <span className="text-[32px] font-medium">
                                        <span className='text-gray-800'> framework</span>
                                    </span>
                                </div>
                            </div>
                        </div>
                        <div className='flex flex-row mt-[60] justify-between'>
                            <div className='w-[400] overflow-hidden'>
                                {/* <div className="flex flex-col mt-[140]">
                                    <span className="text-[32px] font-medium">
                                        <span className='text-gray-800'>Fueled by</span>
                                        <span className='text-gray-400'> Armaan</span>
                                        <span className='text-gray-800'> core</span>
                                    </span>
                                    <span className="text-[32px] font-medium">
                                        <span className='text-gray-800'> framework</span>
                                    </span>
                                </div> */}
                                <div className="flex flex-col mt-[45]">
                                    <span className="text-[22px] font-medium">
                                        " <span className='text-gray-600 text-[20px]'>The transformation</span>
                                    </span>
                                    <span className="text-[16px] font-light text-justify mt-[10]">
                                        <span className='text-gray-600'>
                                            We are currently operating with 80% of our platform powered by modern JavaScript frameworks such as React, Next.js, and React Native, 
                                            enabling a fast, interactive, and seamless user experience across web and mobile platforms. Our earlier version was built using Laravel, 
                                            which served as a solid foundation. However, we are now in the process of fully transforming our stack to JavaScript-based technologies 
                                            to enhance performance, scalability, and development agility.
                                        </span>
                                    </span>
                                    <span className="text-[22px] font-medium text-right">
                                        <span className='text-gray-600 text-[16px]'>Rithin ( Developer ).</span> "
                                    </span>
                                </div>
                            </div>
                            <div className='w-[800] h-[450] relative overflow-x-hidden'>
                                <div className='w-[800] h-[400]'>
                                    <AboutUsAnimationTech/>
                                </div>
                                <div className='absolute top-[20] left-[130] bg-white border border-[#a7f2ee] rounded-md h-[40] w-[130]'>
                                    <div className='flex flex-row justify-center items-center h-full w-full'>
                                        <img 
                                            src='/images/tech_laravel.png'
                                            alt='tech'
                                            className='h-[25]'
                                        />
                                    </div>
                                </div>
                                <div className='absolute top-[85] left-[545] bg-white border border-[#a7f2ee] rounded-md h-[40] w-[125]'>
                                    <div className='flex flex-row justify-center items-center h-full w-full'>
                                        <img 
                                            src='/images/tech_node.png'
                                            alt='tech'
                                            className='h-[25]'
                                        />
                                    </div>
                                </div>
                                <div className='absolute top-[85] left-[675] bg-white border border-[#a7f2ee] rounded-md h-[40] w-[125]'>
                                    <div className='flex flex-row justify-center items-center h-full w-full'>
                                        <img 
                                            src='/images/tech_express.png'
                                            alt='tech'
                                            className='h-[25]'
                                        />
                                    </div>
                                </div>
                                <div className='absolute top-[240] left-[655] bg-white border border-[#a7f2ee] rounded-md h-[40] w-[145]'>
                                    <div className='flex flex-row justify-center items-center h-full w-full'>
                                        <img 
                                            src='/images/tech_docker.png'
                                            alt='tech'
                                            className='h-[25]'
                                        />
                                    </div>
                                </div>
                                <div className='absolute top-[200] left-[104] bg-white border border-[#a7f2ee] rounded-full h-[60] w-[60]'>
                                    <div className='flex flex-row justify-center items-center h-full w-full'>
                                        <img 
                                            src='/images/tech_ios.png'
                                            alt='tech'
                                            className='h-[45]'
                                        />
                                    </div>
                                </div>
                                <div className='absolute top-[300] left-[130] bg-white border border-[#a7f2ee] rounded-full h-[60] w-[60]'>
                                    <div className='flex flex-row justify-center items-center h-full w-full'>
                                        <img 
                                            src='/images/tech_android.png'
                                            alt='tech'
                                            className='h-[40]'
                                        />
                                    </div>
                                </div>
                                <div className='absolute top-[360] left-[370] bg-white border border-[#a7f2ee] rounded-md h-[45] w-[150]'>
                                    <div className='flex flex-row justify-center items-center h-full w-full'>
                                        <img 
                                            src='/images/tech_react_native.png'
                                            alt='tech'
                                            className='h-[25]'
                                        />
                                    </div>
                                </div>
                                <div className='absolute top-[360] left-[525] bg-white border border-[#a7f2ee] rounded-md h-[45] w-[100]'>
                                    <div className='flex flex-row justify-center items-center h-full w-full'>
                                        <img 
                                            src='/images/tech_next.png'
                                            alt='tech'
                                            className='h-[35]'
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className='flex flex-row mt-[100] justify-between'>
                            <div className='flex-1'>
                                <div className="flex flex-col">
                                    <span className="text-[32px] font-medium">
                                        <span className='text-gray-800'>Global</span>
                                        <span className='text-gray-400'> Partners</span>
                                        <span className='text-gray-800'> and</span>
                                    </span>
                                    <span className="text-[32px] font-medium">
                                        <span className='text-gray-800'> Providers</span>
                                    </span>
                                </div>
                            </div>
                            <div className='pt-[31]'>
                                <div className='px-[30] h-[40] bg-[#e62252] rounded-xl flex flex-row items-center justify-center'>
                                    <span className='font-normal text-[14px] text-white'>
                                        More Partners
                                    </span>
                                </div>
                            </div>
                        </div>
                        <div className='grid grid-cols-5 gap-[30] mt-[60]'>
                            <div className='h-[120] bg-[#f9f9f9] rounded-xl flex flex-row justify-center items-center'>
                                <img 
                                    src='/images/partners/p1.png'
                                    alt='hotel image'
                                    className='h-[80]'
                                />
                            </div>
                            <div className='h-[120] bg-[#f9f9f9] rounded-xl flex flex-row justify-center items-center'>
                                <img 
                                    src='/images/partners/p2.png'
                                    alt='hotel image'
                                    className='h-[80]'
                                />
                            </div>
                            <div className='h-[120] bg-[#f9f9f9] rounded-xl flex flex-row justify-center items-center'>
                                <img 
                                    src='/images/partners/p3.png'
                                    alt='hotel image'
                                    className='h-[80]'
                                />
                            </div>
                            <div className='h-[120] bg-[#f9f9f9] rounded-xl flex flex-row justify-center items-center'>
                                <img 
                                    src='/images/partners/p4.png'
                                    alt='hotel image'
                                    className='h-[80]'
                                />
                            </div>
                            <div className='h-[120] bg-[#f9f9f9] rounded-xl flex flex-row justify-center items-center'>
                                <img 
                                    src='/images/partners/p5.png'
                                    alt='hotel image'
                                    className='h-[80]'
                                />
                            </div>
                        </div>
                        <div className='grid grid-cols-5 gap-[30] mt-[30]'>
                            <div className='h-[120] bg-[#f9f9f9] rounded-xl flex flex-row justify-center items-center'>
                                <img 
                                    src='/images/partners/p6.png'
                                    alt='hotel image'
                                    className='h-[80]'
                                />
                            </div>
                            <div className='h-[120] bg-[#f9f9f9] rounded-xl flex flex-row justify-center items-center'>
                                <img 
                                    src='/images/partners/p7.png'
                                    alt='hotel image'
                                    className='h-[80]'
                                />
                            </div>
                            <div className='h-[120] bg-[#f9f9f9] rounded-xl flex flex-row justify-center items-center'>
                                <img 
                                    src='/images/partners/p8.png'
                                    alt='hotel image'
                                    className='h-[80]'
                                />
                            </div>
                            <div className='h-[120] bg-[#f9f9f9] rounded-xl flex flex-row justify-center items-center'>
                                <img 
                                    src='/images/partners/p9.png'
                                    alt='hotel image'
                                    className='h-[80]'
                                />
                            </div>
                            <div className='h-[120] bg-[#f9f9f9] rounded-xl flex flex-row justify-center items-center'>
                                <img 
                                    src='/images/partners/p10.png'
                                    alt='hotel image'
                                    className='h-[80]'
                                />
                            </div>
                        </div>
                        <div className='grid grid-cols-5 gap-[30] mt-[30]'>
                            <div className='h-[120] bg-[#f9f9f9] rounded-xl flex flex-row justify-center items-center'>
                                <img 
                                    src='/images/partners/p11.png'
                                    alt='hotel image'
                                    className='h-[80]'
                                />
                            </div>
                            <div className='h-[120] bg-[#f9f9f9] rounded-xl flex flex-row justify-center items-center'>
                                <img 
                                    src='/images/partners/p12.png'
                                    alt='hotel image'
                                    className='h-[80]'
                                />
                            </div>
                            <div className='h-[120] bg-[#f9f9f9] rounded-xl flex flex-row justify-center items-center'>
                                <img 
                                    src='/images/partners/p13.png'
                                    alt='hotel image'
                                    className='h-[80]'
                                />
                            </div>
                        </div> 
                    </div>
                </div>
            </div>
            <GlobalFooter/>
        </>
    );
}

import { ChatBubbleLeftRightIcon, ClipboardDocumentCheckIcon, ClockIcon, UserGroupIcon } from "@heroicons/react/24/outline";

export default function DetailPageImportant() {
    return (
        <>
            <div className='flex flex-col md:mt-[50] mt-[30]'>
                <span className='font-medium md:text-lg text-md+
                 text-black'>
                    We Promise
                </span>
                <div className="mt-[20] pr-[10]">
                    <div className="flex flex-wrap">
                        {/* Item 1 */}
                        <div className="md:w-1/2 pr-[10] mb-[20]">
                            <div className="flex flex-row">
                                <div className="w-[40] h-[50]">
                                    <ClockIcon className="w-[26] h-[26] text-gray-600" />
                                </div>
                                <div className="flex-1">
                                    <div className="flex flex-col">
                                        <span className="font-normal text-sm text-black">
                                            Free cancellation for 48 hours
                                        </span>
                                        <div className="mt-[0]">
                                            <span className="font-normal text-xs text-gray-500">
                                                Get a full refund if you change your mind.
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Item 2 */}
                        <div className="md:w-1/2 pr-[10] mb-[20]">
                            <div className="flex flex-row">
                                <div className="w-[40] h-[50]">
                                    <ChatBubbleLeftRightIcon className="w-[26] h-[26] text-gray-600" />
                                </div>
                                <div className="flex-1">
                                    <div className="flex flex-col">
                                        <span className="font-normal text-sm text-black">
                                            24 Hour support from Qbstay
                                        </span>
                                        <div className="mt-[0]">
                                            <span className="font-normal text-xs text-gray-500">
                                                Get full time support from our team.
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Item 3 */}
                        <div className="md:w-1/2 pr-[10] mb-[20] mt-[5]">
                            <div className="flex flex-row">
                                <div className="w-[40] h-[50]">
                                    <ClipboardDocumentCheckIcon className="w-[26] h-[26] text-gray-600" />
                                </div>
                                <div className="flex-1">
                                    <div className="flex flex-col">
                                        <span className="font-normal text-sm text-black">
                                            Full guarantee from QuickBzar
                                        </span>
                                        <div className="mt-[0]">
                                            <span className="font-normal text-xs text-gray-500">
                                                Maximum guarantee from our team.
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Item 4 */}
                        <div className="md:w-1/2 pr-[10] mb-[20] mt-[5]">
                            <div className="flex flex-row">
                                <div className="w-[40] h-[50]">
                                    <UserGroupIcon className="w-[26] h-[26] text-gray-600" />
                                </div>
                                <div className="flex-1">
                                    <div className="flex flex-col">
                                        <span className="font-normal text-sm text-black">
                                            Trusted by thousands of users
                                        </span>
                                        <div className="mt-[0]">
                                            <span className="font-normal text-xs text-gray-500">
                                                We’ve helped thousands find stays with ease.
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
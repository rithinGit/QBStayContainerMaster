'use client'; // Only if you're using Next.js App Router

import { ExclamationCircleIcon } from '@heroicons/react/24/outline';
import { motion } from 'framer-motion';
import '@/styles/ToastStyleInclude.css';

export default function CommonToastManagerError({ error , message }) {
    return (
        <div className="fixed top-0 left-0 w-full z-50 pointer-events-none">
            <motion.div
                initial={{ y: 200, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="absolute top-[10px] right-[10px] z-50 h-[60px] rounded-sm toast_style_shadow bg-[#FF9800]"
            >
                <div className="flex flex-row h-full pr-[15px]">
                    <div className="w-[60px] h-full flex justify-center items-center bg-[#F57C00] rounded-l-sm">
                        <ExclamationCircleIcon className="w-[30px] h-[30px] text-white" />
                    </div>
                    <div className="flex-1 pl-[10px] pr-[10px] flex items-center">
                        <div className="flex flex-col">
                            <span className="text-white text-[15px] font-medium">
                                {error || "Error"}
                            </span>
                            <span className="text-white text-[13px] font-normal">
                                {message || "Something went wrong, please try again"}
                            </span>
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
'use client'; // Only if you're using Next.js App Router
import { ExclamationTriangleIcon } from '@heroicons/react/24/outline';
import { motion } from 'framer-motion';
import '@/styles/ToastStyleInclude.css';

export default function CommonToastManageInfo({ info , message }) {
    return (
        <div className="fixed top-0 left-0 w-full z-50 pointer-events-none">
            <motion.div
                initial={{ y: 200, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="absolute top-[10px] right-[10px] z-50 toast_style_normal"
            >
                <div className='flex flex-row items-center justify-center px-[25] py-[12]'>
                    <ExclamationTriangleIcon className="w-[20px] h-[20px] text-[#FF9800]" />
                    <span className='font-light text-[14px] text-gray-200 ml-[8]'>
                        {message || "Something went wrong !"}
                    </span>
                </div>
            </motion.div>
        </div>
    );
}
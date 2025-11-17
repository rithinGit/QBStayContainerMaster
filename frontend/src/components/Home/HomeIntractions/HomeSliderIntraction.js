'use client'; // Client side
import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
//import Image from 'next/image';

export default function HomeSliderIntraction({ sliderContent }) {
    ////
    const router = useRouter();
    ////Constants and states
    const [currentSlide, setCurrentSlide] = useState(0);
    const [thsViewIsActive, setThsViewIsActive] = useState(false);
    ////When mounted
    useEffect(() => {
        // Remove SSR image
        const ssrImage = document.getElementById('homeSliderSSR');
        if (ssrImage && ssrImage.parentNode) {
            ssrImage.remove(); // Clean and simple DOM removal
            setThsViewIsActive(true);
        }
    }, []);
    ////Change to next slide
    const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % sliderContent.length);
    };
    ////Change to previous slide
    const prevSlide = () => {
        setCurrentSlide((prev) => (prev - 1 + sliderContent.length) % sliderContent.length);
    };
    ////
    const userClickedSliderPromo = (currentSlide) => {
        ////Get the slider data
        const sliderDataList = sliderContent?.[currentSlide];
        ////Redirect to ad if ok
        if (
            sliderDataList?.typeOfSlider === 1 && 
            sliderDataList?.theUniqueIdFull.length > 4
        ) {
            ////Redirect to ad details page
            router.push('/details/'+sliderDataList?.theUniqueIdFull);
            ////
        }
        ////When user selected
        if (sliderDataList?.typeOfSlider === 2) {
            ////Redirect listing page
            router.push('/listing');
            ////
        }
        ////When category selected
        if (sliderDataList?.typeOfSlider === 3) {
            ////Redirect listing page
            router.push('/listing');
            ////
        }
        ////When external link
        if (
            sliderDataList?.typeOfSlider === 5 && 
            sliderDataList?.theExternalUrl && 
            sliderDataList?.theExternalUrl.length > 4
        ) {
            ////Redirect listing page
            if (typeof window !== 'undefined') {
                // Open in a new tab
                window.open(sliderDataList?.theExternalUrl, '_blank', 'noopener,noreferrer');
            }
            ////
        }
        ////Else in future
        ////
    }
    ////Auto-slide functionality (optional)
    useEffect(() => {
        const interval = setInterval(() => {
            nextSlide(); // Automatically move to next slide
        }, 5000);
        return () => clearInterval(interval);
    }, [currentSlide]);
    ////
    return (
        <>
            {thsViewIsActive && (
                <div className="w-full h-[210px] md:h-[500px] bg-gray-400 md:bg-gray-100 rounded-lg md:rounded-2xl mt-[30px] md:mt-[60px] relative overflow-hidden select-none">
                    <AnimatePresence exitBeforeEnter>
                        {/* Map through the slider content but only display the current slide */}
                        <motion.div 
                            onClick={() => userClickedSliderPromo(currentSlide)}
                            key={currentSlide}  // Use the current slide as the key
                            className="absolute top-0 w-full h-full cursor-pointer"
                            initial={{ x: 100 }}  // Off-screen position for non-active slides
                            animate={{ x: 0 }}  // Move active slide to center
                            exit={{ x: -100 }}  // Slide out of the view
                            transition={{
                                type: 'spring',
                                stiffness: 200,
                                damping: 25,
                                duration: 0.5,
                            }}
                            drag="x" // Enable horizontal drag
                            dragConstraints={{ left: 0, right: 0 }} // Prevent dragging outside the container
                            onDragEnd={(e, info) => {
                                // Handle the drag end
                                if (info.offset.x > 100) {
                                    prevSlide(); // Swiped right
                                } else if (info.offset.x < -100) {
                                    nextSlide(); // Swiped left
                                }
                            }}
                        >
                            <img
                                className="w-full h-full rounded-lg md:rounded-2xl object-cover pointer-events-none border border-gray-200"
                                src={sliderContent?.[currentSlide]?.imageLocation}
                                alt={`Slider ${currentSlide + 1}`}
                                loading={currentSlide === 0 ? 'eager' : 'lazy'}
                                draggable="false"
                            />
                            {/* <Image
                                src={decodeURIComponent(sliderContent?.[currentSlide]?.imageLocation)}
                                alt={`Slider ${currentSlide + 1}`}
                                fill
                                priority={currentSlide === 0} // eager for first image, lazy for others
                                draggable={false}
                                className="w-full h-full rounded-lg md:rounded-2xl object-cover pointer-events-none border border-gray-200"
                            /> */}
                        </motion.div>
                    </AnimatePresence>
                    <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
                        {sliderContent.map((_, index) => (
                            <div
                                key={index}
                                onClick={() => setCurrentSlide(index)}
                                className={`w-3 h-3 rounded-full transition cursor-pointer ${
                                    index === currentSlide
                                        ? 'bg-white'
                                        : 'bg-white/50 hover:bg-white/70'
                                }`}
                                aria-label={`Go to slide ${index + 1}`}
                            />
                        ))}
                    </div>
                </div>
            )}
        </>
    );
}

'use client';
import { DotLottieReact } from "@lottiefiles/dotlottie-react";


export default function AboutUsAnimationTech() {

    return (
        <>
            <DotLottieReact
                src="/animations/tech_engine.lottie"
                style={{ width: '100%', height: '100%' }}
                loop
                autoplay
            />
        </>
    );
}
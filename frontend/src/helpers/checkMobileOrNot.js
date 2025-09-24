import { useEffect, useState } from "react";

export function useIsMobile(breakpoint = 768) {
    const [isMobile, setIsMobile] = useState(true); //false

    useEffect(() => {
        // check initial
        const checkScreen = () => setIsMobile(window.innerWidth < breakpoint);

        checkScreen();
        window.addEventListener("resize", checkScreen);
        return () => window.removeEventListener("resize", checkScreen);
    }, [breakpoint]);

    return isMobile;
}

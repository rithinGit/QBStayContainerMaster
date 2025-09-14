'use client';
import { ShareIcon } from "@heroicons/react/24/outline";
import ShareAdLinkModel from "../ModelAndPopUps/ShareAdLinkModel";
import { useEffect, useState } from "react";
import CommonToastManagerSuccess from "../InfoAndError/CommonToastManagerSuccess";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import QbilaProceedModel from "../ModelAndPopUps/QbilaProceedModel";

export default function GlobalQbilaHolder({detailPageData,globalSiteUrl}) {
    ////
    const [engageQbilaModel, setEngageQbilaModel] = useState(false);
    ////
    const userClieckedQbilaThisAdHere = () => {
        ////
        setEngageQbilaModel(true);
        ////
    }
    ////
    const closeTheQbilaModel = () => {
        ////
        setEngageQbilaModel(false);
        ////
    };
    ////
    return (
        <>
            <div 
                onClick={() => userClieckedQbilaThisAdHere()}
                className="md:mr-[22] mr-[10] h-[44] w-[44] md:h-[54] md:w-[54] rounded-full mt-[-6] md:mt-[-1] relative cursor-pointer"
            >
                <DotLottieReact
                    src="/animations/qbila_icon_ai.lottie"
                    style={{ width: '100%', height: '100%' }}
                    loop
                    autoplay
                />
                <div className="absolute bg-[#f93f6c] rounded-sm top-[28] md:top-[33] left-[6] md:left-[9] h-[16]">
                    <div className="mt-[-5]">
                        <span className="text-white text-[11px] font-normal px-[3]">
                            QBila
                        </span>
                    </div>
                </div>
            </div>
            {engageQbilaModel &&
                <QbilaProceedModel 
                    closeTheQbilaModel={closeTheQbilaModel}
                />
            }
        </>
    );
}
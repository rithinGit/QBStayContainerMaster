import GlobalFooter from "@/components/Footer/GlobalFooter";
import GlobalHeader from "@/components/Header/GlobalHeader";
import CommonNotFoundError from "@/components/InfoAndError/CommonNotFoundError";

// app/not-found.js
export default function NotFound() {
    return (
        <>
            <div className='flex flex-row justify-center'>
                <div className='lg:w-[1240] md:w-[768]'>
                    <GlobalHeader viewType={2}/>
                    <CommonNotFoundError/>
                </div>
            </div>
            <GlobalFooter/>
        </>
    );
}

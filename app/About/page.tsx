



import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import BlinkingDot from "@/components/ui/BlinkingDot";
import aud from  "../../public/images/aud.jpg"


export default function About(){

    return(
        <>

        <NavBar/>

        <div className="mt-10">
            <div className="flex gap-1 items-center border border-gray-400 rounded-full px-2 py-1 w-fit">
                  <BlinkingDot height="h-2" width="w-2" color="bg-orange" />
                  <p className="text-xss font-semibold">ESt.MMXIV // MANIFESTO</p>
                </div>

                <div className="w-full md:w-4/6">
                    <h1 className="xl:text-5xl text-2xl lg:text-2xl font-montserrat-alt-bold  uppercase font-extrabold mt-5">where creative culture meets collective ambition</h1>

                    <div className="w-full md:w-2/3 mt-1">
                          <p className="text-xs mt-1 text-gray-two">Randezvous is an intimate, curated collective uniting art directors, sound architects, and technical builders. We exist to bridge the gap between underground creative vision and disciplined engineering execution.</p>
                    </div>
                </div>
        </div>

        <div className="mt-5">

            <div className="">
                <div className="h-1/3">
                    <img src={aud.src} alt="Rendezvous" className="w-full"/>
                </div>

                <div className="mt-1 text-gray-two md:flex flex-row md:items-center md:justify-between  md:py-3 md:px-2">
                    <div>
                    <div className="flex gap-1 items-center">
                  <BlinkingDot height="h-2" width="w-2" color="bg-orange" />
                  <p className="text-xss font-semibold">SALON ARCHIVE // NO.04 - BERLIN STUDIO</p>
                </div>
                    </div>
                    <div>
                         <p className="text-xss font-semibold">LATE NIGHT CRITIQUE & PROTOTYPING</p>
                    </div>
                </div>
            </div>
        </div>

        {/* <Footer/> */}

        
        </>
    );
}
"use client";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import BlinkingDot from "@/components/ui/BlinkingDot";
import aud from  "../../public/images/aud.jpg"
import Dot from "@/components/ui/Dot";
import {ScalesIcon ,SealCheckIcon ,CirclesThreeIcon, ArrowUpRightIcon} from "@phosphor-icons/react";
import CTA from "@/components/cta";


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

        <div className="-mx-5 xl:-mx-10  mt-5 py-10 px-5 md:px-10 flex flex-col md:flex-row gap-5 items-start justify-between">
            <div className="w-full md:w-1/2">
                 <div className="flex gap-1 items-center">
                  <Dot height="h-1" width="w-1" color="bg-orange" />
                  <p className="text-xss font-semibold">Origin & Philosophy</p>
                </div>
                 <h1 className="text-xl font-extrabold mt-1">Beyond the Algorithm</h1>
                 <div className="md:w-4/5">
                     <p className="text-xs mt-2 text-gray-two">
                    Modern creative work has been flattened into endless feeds and transactional networking. Randezvous was founded as an antidote: a high-trust ecosystem where digital builders and cultural tastemakers gather in physical and digital salons to ship work that actually matters.
                 </p>
                 <p className="text-xs mt-1 text-gray-two">
                    We reject passive spectatorship. Every member is vetted not for follower count, but for craft, curiosity, and the drive to build alongside peers who challenge their perspective.
                 </p>
                 </div>
            </div>
            <div className="w-full md:w-1/2 flex justify-center mt-10 md:mt-0">

               <div className="w-full md:w-2/3">

                <div className="flex items-start justify-between">
                    <div>
                        <div className="flex items-center gap-2">
                            <span className="text-xss text-orange font-bold">01</span>
                            <p className="font-bold">1:1 Creative Technical Balance</p>
                        </div>
                        <p className="text-xs text-gray-two mt-1">
                            Every cohort and salon maintains strict equilibrium between visual directors, spatial designers, and systems engineers.
                        </p>
                    </div>
                    <div className="text-gray-two text-xs"><ScalesIcon size={12} /></div>
                </div>

                 <div className="flex items-start justify-between mt-5">
                    <div>
                        <div className="flex items-center gap-2">
                            <span className="text-xss text-orange font-bold">02</span>
                            <p className="font-bold">Curational Vetting</p>
                        </div>
                        <p className="text-xs text-gray-two mt-1">
                             Membership is reviewed by active peers to preserve signal-to-noise ratio, intimacy, and mutual respect.
                        </p>
                    </div>
                    <div className="text-gray-two text-xs"><SealCheckIcon size={12} /></div>
                </div>

                  <div className="flex items-start justify-between mt-5">
                    <div>
                        <div className="flex items-center gap-2">
                            <span className="text-xss text-orange font-bold">03</span>
                            <p className="font-bold">Autonomous Pods</p>
                        </div>
                        <p className="text-xs text-gray-two mt-1">
                              Small, self-directed squads form organically around shared obsessions—shipping installations, tools, and exhibitions.
                        </p>
                    </div>
                    <div className="text-gray-two text-xs"><CirclesThreeIcon size={12} /></div>
                </div>

               </div>
            
            </div>
    </div>


    <div className="mt-10 mb-10">

        <div className="mt-5  flex flex-col md:flex-row gap-5 md:items-center md:justify-between">

            <div>
                <div className="flex gap-1 items-center">
                     <Dot height="h-1" width="w-1" color="bg-orange" />
                     <span className="font-bold text-xss text-gray-two">ARCHITECTURE</span>

                </div>
                <h3 className="text-xl font-bold">Three Core Pillars</h3>
            </div>
            <div>
                <p className="text-xs text-gray-two">The structural framework powering our global community, cohorts, and physical spaces.</p>
            </div>


        </div>


        <div className="mt-2 flex flex-col md:flex-row items-center gap-5">

            <div className="border-light-orange bg-black-two rounded-md px-5 py-10 ">
                <div className="flex items-center justify-between">
                    <span className="text-xs font-bold"> 01/ Curated Salons</span>
                    <Dot height="h-1" width="w-1" color="bg-orange" />
                </div>
                <p className="text-xs text-gray-two mt-5">Intimate nocturnal gatherings, critique lounges, and live WIP showcases designed for candid feedback and unhurried dialogue. </p>

                  <hr className="mt-5 border border-orange"/>

            <div className="flex items-center justify-between mt-5">
                <p className="font-bold text-xs text-gray-two">NOCTURNAL FORMAT</p>
                <ArrowUpRightIcon size={15} />
                
            </div>
            </div>

             <div className="border-light-orange bg-black-two rounded-md px-5 py-10 ">
                <div className="flex items-center justify-between">
                    <span className="text-xs font-bold"> 02/ The Link Up</span>
                    <Dot height="h-1" width="w-1" color="bg-orange" />
                </div>
                <p className="text-xs text-gray-two mt-5">6-week intensive creative-technical cohorts pairing visionaries with engineers to prototype and ship ambitious systems </p>

                  <hr className="mt-5 border border-orange"/>

            <div className="flex items-center justify-between mt-5">
                <p className="font-bold text-xs text-gray-two">6 WEEK COHORTS</p>
                <ArrowUpRightIcon size={15} />
                
            </div>
            </div>


             <div className="border-light-orange bg-black-two rounded-md px-5 py-10 ">
                <div className="flex items-center justify-between">
                    <span className="text-xs font-bold"> 03/ Global City Hubs </span>
                    <Dot height="h-1" width="w-1" color="bg-orange" />
                </div>
                <p className="text-xs text-gray-two mt-5">12 physical studio and gallery satellites across Berlin, NYC, London, and Tokyo—accessible to all active members.</p>

                  <hr className="mt-5 border border-orange"/>

            <div className="flex items-center justify-between mt-5">
                <p className="font-bold text-xs text-gray-two">PHYSICAL SPACES</p>
                <ArrowUpRightIcon size={15} />
                
            </div>
            </div>
            

            

          

        </div>
    </div>

         <div className="-mx-5 xl:-mx-10 py-10 px-5 md:px-10 bg-black-two">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-0">

            <div className="md:border-r md:border-gray-400 md:pr-5">
                <h2 className="text-5xl font-extrabold font-montserrat-alt-bold">200<span className="text-orange">+</span></h2>
                <div className="flex gap-1 items-center mt-2">
                    <Dot height="h-1" width="w-1" color="bg-orange" />
                    <p className="text-xss font-semibold text-gray-two">ACTIVE MEMBERS</p>
                </div>
            </div>

            <div className="md:border-r md:border-gray-400 md:px-5">
                <h2 className="text-5xl font-extrabold font-montserrat-alt-bold">34</h2>
                <div className="flex gap-1 items-center mt-2">
                    <Dot height="h-1" width="w-1" color="bg-orange" />
                    <p className="text-xss font-semibold text-gray-two">SYSTEMS & EXHIBITIONS</p>
                </div>
            </div>

            <div className="md:pl-5">
                <h2 className="text-5xl font-extrabold font-montserrat-alt-bold">12</h2>
                <div className="flex gap-1 items-center mt-2">
                    <Dot height="h-1" width="w-1" color="bg-orange" />
                    <p className="text-xss font-semibold text-gray-two">GLOBAL CITY HUBS</p>
                </div>
            </div>

        </div>
    </div>

    <CTA/>

        <Footer/>

        
        </>
    );
}
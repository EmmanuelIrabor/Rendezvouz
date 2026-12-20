import Dot from "@/components/ui/Dot";
import { Aurora } from "./aurora";

export default function CTA() {
    return (
        <div>
         <Aurora className="-mx-5 xl:-mx-10 px-5 xl:px-10 h-full">
        <section
            className="-mx-5 xl:-mx-10 px-5 md:px-10 py-16 md:py-24 border-y border-white/10"
            
        >
            <p className="text-xss font-bold uppercase tracking-wider text-orange">Join 200+ Global Visionaries</p>

            <h2 className="mt-2 text-3xl md:text-5xl font-extrabold uppercase font-montserrat-alt-bold">
                Step into the circle.
            </h2>

            <p className="mt-4 text-xs md:text-sm text-gray-two w-full md:w-1/2">
                We review applications every rolling quarter. Ideal applicants are established creative directors, managers with proven agency track records, or serial founders bridging art and commerce.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <button className="bg-white text-black text-xss font-bold uppercase rounded-full px-6 py-3">
                    Apply for Membership
                </button>
                <button className="border border-gray-400 text-xss font-bold uppercase rounded-full px-6 py-3">
                    Read Guild Charters
                </button>
            </div>

            <div className="mt-10 flex flex-wrap gap-5">
                <div className="flex gap-1 items-center">
                    <Dot height="h-1" width="w-1" color="bg-orange" />
                    <p className="text-xss font-semibold uppercase">Zero Fluff</p>
                </div>
                <div className="flex gap-1 items-center">
                    <Dot height="h-1" width="w-1" color="bg-orange" />
                    <p className="text-xss font-semibold uppercase">Curated Introductions</p>
                </div>
                <div className="flex gap-1 items-center">
                    <Dot height="h-1" width="w-1" color="bg-orange" />
                    <p className="text-xss font-semibold uppercase">Direct Capital Flow</p>
                </div>
            </div>
        </section>
        </Aurora>
        </div>
    );
}
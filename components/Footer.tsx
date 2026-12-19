
import Image from "next/image";
import Link from "next/link";
import Logo from "../public/images/logo.png"
export default function Footer(){


    return (

         <footer className="mt-10 pb-2">
                   <div className="flex flex-col xl:flex-row items-center justify-between gap-5">
                    <div className="flex items-center gap-2">
                      <Image src={Logo} alt="Rendezvous Logo" width={30} height={30} />
                      <p className="text-xss text-gray-two">© 2026 Rendezvous</p>
                    </div>
                    <div className="flex items-center gap-5">
                      <Link href={'/'} className="text-xss text-gray-two">Socials</Link>
                      <Link href={'/'} className="text-xss text-gray-two">Privacy Policy</Link>
                      <Link href={'/'} className="text-xss text-gray-two">Terms of Service</Link>
                      <Link href={'/'} className="text-xss text-gray-two">Contact</Link>
                    </div>
                   </div>
              </footer>
    );
}
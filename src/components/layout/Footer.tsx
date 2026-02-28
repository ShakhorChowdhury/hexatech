import React from "react";
import Link from "next/link";
import Image from "next/image";

const Footer = () => {
  return (
    <section className="min-h-[50vh] bg-[#120220] flex flex-col lg:flex-row items-center py-10">
      <div className="container mx-auto ">
      <div className="flex flex-col lg:flex-row px-8 md:items-center justify-between w-full">
        <div className="w-[50%]">
           <Image src="/icons/hexatech.svg" alt="Hexatech Logo" width={512} height={512} className="h-72 w-72" />
        </div>

        <div className="w-[50%] flex flex-col">
            <h1 className="font-logo text-white text-5xl mb-6">HEXATECH</h1>
            <div className="h-0.5 bg-white/10 w-1/2 mb-8"/>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-24">
                <ul className="flex flex-col gap-2 text-lg">
                    <li><Link href="/about" className="text-white hover:text-purple-400">About</Link></li>
                    <li><Link href="/services" className="text-white hover:text-purple-400">Services</Link></li>
                    <li><Link href="/contact" className="text-white hover:text-purple-400">Projects</Link></li>
                    <li><Link href="/contact" className="text-white hover:text-purple-400">Contact</Link></li>
                </ul>
                                <ul className="flex flex-col gap-2 text-lg">
                    <li><Link href="/about" className="text-white hover:text-purple-400">Privacy Policy</Link></li>
                    <li><Link href="/services" className="text-white hover:text-purple-400">Terms and Conditions</Link></li>
                </ul>
                <div className="grid grid-cols-2 gap-6">
                  <Image src="/icons/facebook.png" alt="Social Media Icons" width={256} height={256} className="h-12 w-12" />
                  <Image src="/icons/linkedin.png" alt="Social Media Icons" width={256} height={256} className="h-12 w-12" />
                  <Image src="/icons/whatsapp.png" alt="Social Media Icons" width={256} height={256} className="h-12 w-12" />
                  <Image src="/icons/instagram.png" alt="Social Media Icons" width={256} height={256} className="h-12 w-12" />
                  </div>
            </div>
        
        </div>
      </div>
 
          <div className="w-full h-0.5 bg-white/10 mt-12"/>

      <div className="w-full text-center mt-6">
        <p className="text-white/50">© 2026 Hexatech. All rights reserved.</p>
      </div>
      </div>
    </section>
  );
};

export default Footer;

import React from "react";
import Link from "next/link";
import Image from "next/image";

const Footer = () => {
  return (
    <section className="relative min-h-[50vh] bg-[#120220] flex flex-col lg:flex-row py-10">
      
     <div className="absolute top-0 right-0 lg:-top-10 lg:right-0">
          <Image src="/icons/footer-bg.svg" alt="Footer Background" width={512} height={512} className="h-32 lg:h-[400] w-full object-cover opacity-3" />
     </div>

          <div className="absolute bottom-0 left-0">
          <Image src="/icons/footer-bg2.svg" alt="Footer Background" width={512} height={512} className="h-32  lg:h-48 w-full lg:object-cover opacity-5" />
     </div>


      <div className=" container mx-auto">


      <div className="flex flex-col lg:flex-row px-6 items-start md:items-center justify-between w-full">
        <div className="lg:w-[50%] mb-4 lg:mb-0">
           <Image src="/icons/hexatech.svg" alt="Hexatech Logo" width={512} height={512} className="h-32 w-32 lg:h-72 lg:w-72" />
        </div>

        <div className="lg:w-[50%] flex flex-col">
            <h1 className="font-logo text-white text-4xl lg:text-5xl mb-6">HEXATECH</h1>
            <div className="h-0.5 bg-white/10 w-1/2 mb-8"/>
            <div className=" lg:flex justify-between gap-6 lg:gap-0 font-inter">
              <div className="flex gap-16">
                <ul className="flex flex-col gap-4 text-lg">
                    <li><Link href="/about" className="text-white hover:text-purple-400">About</Link></li>
                    <li><Link href="/services" className="text-white hover:text-purple-400">Services</Link></li>
                    <li><Link href="/contact" className="text-white hover:text-purple-400">Projects</Link></li>
                    <li><Link href="/contact" className="text-white hover:text-purple-400">Contact</Link></li>
                </ul>
                  <ul className="flex flex-col gap-4 text-lg ">
                    <li><Link href="/about" className="text-white hover:text-purple-400">Privacy Policy</Link></li>
                    <li><Link href="/services" className="text-white hover:text-purple-400">Terms and Conditions</Link></li>
                </ul>
                </div>
                <div className="flex flex-row lg:grid lg:grid-cols-2 gap-6 lg:gap-12 mt-8 lg:mt-0">
                  <Image src="/icons/facebook.png" alt="Social Media Icons" width={256} height={256} className="h-8 w-8 lg:h-12 lg:w-12" />
                  <Image src="/icons/linkedin.png" alt="Social Media Icons" width={256} height={256} className="h-8 w-8 lg:h-12 lg:w-12" />
                  <Image src="/icons/whatsapp.png" alt="Social Media Icons" width={256} height={256} className="h-8 w-8 lg:h-12 lg:w-12" />
                  <Image src="/icons/instagram.png" alt="Social Media Icons" width={256} height={256} className="h-8 w-8 lg:h-12 lg:w-12" />
                  </div>
            </div>
        
        </div>
      </div>
 
          <div className="w-2/4 mx-auto lg:ml-auto h-0.5 bg-white/10 mt-12"/>

      <div className="w-full text-center lg:text-end mt-6">
        <p className="text-white/50">© 2026 Hexatech. All rights reserved.</p>
      </div>
      </div>
    </section>
  );
};

export default Footer;

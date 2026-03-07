import React from "react";
import Link from "next/link";
import Image from "next/image";

const Footer = () => {
  return (
    <section className="relative min-h-[50vh] h-full bg-[#120220] flex flex-col items-start lg:flex-row ">
      
     <div className="absolute top-0 right-0 lg:-top-10 lg:right-0">
          <Image src="/icons/footer-bg.svg" alt="Footer Background" width={512} height={512} className="h-32 lg:h-[400] w-full object-cover opacity-3" />
     </div>

          <div className="absolute bottom-0 left-0">
          <Image src="/icons/footer-bg2.svg" alt="Footer Background" width={512} height={512} className="h-32  lg:h-48 w-full lg:object-cover opacity-5" />
     </div>


      <div className="flex flex-col justify-center w-full container mx-auto  ">

      <div className="flex flex-col lg:flex-row h-full border-purple-300/10  border-b  lg:justify-between  w-full">
        <div className=" mb-4 lg:mb-0 lg:w-[30%] py-12 lg:py-24 px-6 lg:px-0 flex flex-col">
          <div className="flex flex-row items-center gap-2 mb-4">
           <Image src="/icons/hexatech-1.svg" alt="Hexatech Logo" width={256} height={256} className="h-14 w-14" />
           <h1 className="font-logo text-white text-4xl xl:text-5xl ">HEXATECH</h1>
           </div>
           <p className="text-white/70 p-2 font-manrope leading-7 track">A small digital studio helping businesses grow through web development, creative design, and SEO.</p>
        </div>

        <div className=" flex flex-col lg:w-[70%] px-8 lg:px-12 h-full border-l border-purple-300/10  lg:py-24">
            <div className=" lg:flex gap-16 font-manrope ">
              <div className="grid grid-cols-2 lg:flex gap-8 xl:gap-24">
                <ul className="flex flex-col gap-4 ">
                    <p className="text-gray-400 text-lg mb-2">Company</p>
                    <li><Link href="/about" className="text-white text-base hover:text-purple-400">About</Link></li>
                    <li><Link href="/services" className="text-white text-base hover:text-purple-400">Services</Link></li>
                    <li><Link href="/contact" className="text-white text-base hover:text-purple-400">Projects</Link></li>
                    <li><Link href="/contact" className="text-white text-base hover:text-purple-400">Contact</Link></li>
                </ul>
                  <ul className="flex flex-col gap-4 ">
                    <p className="text-gray-400 text-lg mb-2">Hire </p>
                    <li><Link href="/about" className="text-white text-base hover:text-purple-400">Graphics Design</Link></li>
                    <li><Link href="/services" className="text-white text-base hover:text-purple-400">Web Developer</Link></li>
                    <li><Link href="/services" className="text-white text-base hover:text-purple-400">SEO</Link></li>
                </ul>
                 <ul className="flex flex-col gap-4 ">
                  <p className="text-gray-400 text-lg mb-2">Legal </p>
                    <li><Link href="/about" className="text-white text-base hover:text-purple-400">Privacy Policy</Link></li>
                    <li><Link href="/services" className="text-white text-base hover:text-purple-400">Terms &  Conditions</Link></li>
                  
                </ul>
                </div>
                <div className="text-base flex flex-col gap-4 text-white/80 font-manrope mt-8 lg:mt-0">
                <p className="text-gray-400 text-lg mb-2">Contact</p>
                  <p>12345@hexatech.com</p>
                  <p>Mymensingh, Bangladesh</p>
                  <p className="mb-2">+123456789</p>
                <div className="flex flex-row  gap-4 lg:gap-6 mt-8 mb-8 lg:mb-0 lg:mt-0 ">
                  <Image src="/icons/facebook.png" alt="Social Media Icons" width={256} height={256} className="h-6 w-6 lg:h-8 lg:w-8" />
                  <Image src="/icons/linkedin.png" alt="Social Media Icons" width={256} height={256} className="h-6 w-6 lg:h-8 lg:w-8" />
                  <Image src="/icons/whatsapp.png" alt="Social Media Icons" width={256} height={256} className="h-6 w-6 lg:h-8 lg:w-8" />
                  <Image src="/icons/instagram.png" alt="Social Media Icons" width={256} height={256} className="h-6 w-6 lg:h-8 lg:w-8" />
                  </div>
                  </div>
            </div>
        
        </div>
      </div>
 

      <div className="w-full text-center lg:text-end  py-10 px-4 self-end" >
        <p className="text-white/50">© 2026 Hexatech. All rights reserved.</p>
      </div>
      </div>
    </section>
  );
};

export default Footer;

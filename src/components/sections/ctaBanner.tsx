import React from 'react'
import Link from 'next/link'
import Image from 'next/image'

const ctaBanner = () => {
  return (
    <section className='mb-24 flex items-center container mx-auto px-4 lg:px-0'>
        <div className=' w-full h-full border rounded-4xl px-6 lg:px-12 xl:px-16  py-12 lg:py-16 xl:py-12 2xl:py-0 flex flex-col md:flex-row items-start xl:items-center justify-center bg-linear-to-tr from-[#1A0B2E] via-[#240b36] to-[#310E54]'>
           <div className='flex flex-col items-start h-full lg:w-[50%] xl:w-[60%]'>
            <h2 className="font-sans text-white text-3xl lg:text-4xl xl:text-5xl font-semibold lg:w-[90%] 
             text-start mb-4 lg:mb-6 xl:mb-8">Partner with a fresh team dedicated to your growth</h2>
            <p className="font-inter text-blue-100/70 font-light text-base  text-start w-[90%] 
            lg:w-[90%] xl:w-[70%] mb-4 lg:mb-6 xl:mb-8">
                Modern strategies and bespoke design for your next big project.</p>
               <div className='font-inter grid grid-cols-2 grid-rows-2 mb-4 lg:mb-6 xl:mb-8'>
                <div className='text-white/70 border-b border-white/20 pr-4 py-4'>
                     <div className='flex flex-row items-center gap-1 mb-2'>
                       <Image src="/icons/custom2.png" alt="Custom-Built Solutions" width={48} height={48} className='h-8 w-8 opacity-50'/>
                       <span className='text-sm font-semibold text-blue-300'>Custom-Built Solutions</span>
                     </div>
                     
                     <p className='text-xs'>No templates, just results</p>
                </div>
                <div className='text-white/70 border-l border-white/20 border-b p-4'>
                       <div className='flex flex-row items-center gap-1 mb-2'>
                       <Image src="/icons/collab.png" alt="Custom-Built Solutions" width={48} height={48} className='h-8 w-8 opacity-50'/>
                       <span className='text-sm font-semibold text-blue-300'>Direct Collaboration</span>
                     </div>
                     <p className='text-xs'>Work with the creators</p>
                </div>  
                   <div className='text-white/70 pr-4 border-white/20 pr-4 py-4'>
                        <div className='flex flex-row items-center gap-1 mb-2'>
                       <Image src="/icons/workflow.png" alt="Custom-Built Solutions" width={48} height={48} className='h-8 w-8 opacity-50'/>
                       <span className='text-sm font-semibold text-blue-300'>Modern Workflows</span>
                     </div>
                     <p className='text-xs'>Fast, secure, and future-proof</p>
                </div>                
              
            <div className='text-white/70 border-l border-white/20 p-4'>
                          <div className='flex flex-row items-center gap-1 mb-2'>
                       <Image src="/icons/fast.png" alt="Custom-Built Solutions" width={48} height={48} className='h-8 w-8 opacity-50'/>
                       <span className='text-sm font-semibold text-blue-300'>Rapid Delivery</span>
                     </div>
                     <p className='text-xs'>Your project is our top priority</p>
                </div>
            </div>

            
            <Link href="/contact" className="mt-auto block  bg-white shadow-xs shadow-white/20 text-base font-semibold text-center px-8 py-3 rounded-full text-black hover:text-purple-50 hover:bg-purple-900 transition-colors">
              Build Your Project
            </Link>

            </div>
        <div className='hidden lg:block border lg:w-[50%] xl:w-[60%]'>
                <Image src="/contact-2.png" alt="CTA Image" width={512} height={512} className='w-full h-auto' />
        </div>
        
        </div>

    </section>
  )
}

export default ctaBanner;
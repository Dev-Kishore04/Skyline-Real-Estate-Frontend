import React from 'react'
import NavBar from '../components/NavBar'
import Properties from '../components/Properties'
import Properties_2 from '../components/Properties_2'
import Enquiry from '../components/Enquiry'
import Footer from '../components/Footer'

const About = () => {
  return (
    <div>
        <NavBar />

        {/* hero */}
        <div>
            <img className='md:flex hidden' src="/images/about_us.webp.png" alt="" />
            <img className='md:hidden flex' src="/images/about_mobile.png" alt="" />
        </div>
        <div className='w-full pt-14 flex flex-col items-center md:pb-15'>
            <p className='roboto-condensed-bold text-center px-10 text-2xl'>
                <span className='text-[#F38831]'>About</span> Skyline
            </p>
            <p className='roboto-condensed-regular text-[16px] pt-10 md:px-10 px-10 text-center'
            >At Skyline Properties, we go beyond traditional development. We are asset creators who see every piece of land as a canvas for a future legacy. We are committed to building projects that are not only beautiful but also financially sound. This ensures you enjoy immediate quality and see strong long-term value. Our foundation is built on transparency and deep expertise. We meticulously plan and execute every project to guarantee clarity, full compliance, and an investment that lasts. With years of experience in the Chennai real estate market, we have earned a reputation for delivering projects that combine aspirational living with smart investing. Skyline Properties is committed to creating spaces that inspire today and endure for generations to come.</p>
        </div>

        {/* mission & vision */}
        <div className='pb-15 bg-[#F7F7F7]'>
            <p className='py-15  roboto-condensed-bold text-center text-2xl px-5'><span className='text-[#F38831]'>Setting Our Sights:</span> The Skyline Vision</p>
            <div className='flex md:flex-row items-center md:pt-3 justify-center flex-col gap-10'>

                {/* mission */}
                <div className='relative md:w-102 w-80 md:h-118 h-auto flex flex-col items-center p-5 gap-4 shadow-[0px_0px_15px_rgba(0,0,0,0.50)] overflow-hidden pb-5 rounded-3xl'>
                  <img className='bg-white rounded-full w-53 h-53'
                   src="/images/1082945c7a749bb8b541cdb02e388845a362e3dd.jpg" alt="" />
                   <img className='absolute z-0 -bottom-8 scale-110 opacity-50' src="/images/Image.jpg.jpeg" alt="" />
                  <p className='w-27 z-1 m-3 h-10 roboto-condensed-regular text-[15px] flex justify-center items-center bg-[#F4D88E] rounded-sm'>Mission</p>
                  <p className='text-sm z-1 text-center'>To be recognized as Chennai's most trusted and value-centric developer, synonymous with quality, uncompromising compliance, and lasting customer relationships.</p>
                </div>

                {/* vision */}
                <div className='relative md:w-102 w-80 md:h-118 h-auto flex flex-col items-center p-5 gap-4 shadow-[0px_0px_15px_rgba(0,0,0,0.50)] overflow-hidden pb-5 rounded-3xl'>
                  <img className='bg-white rounded-full w-53 h-53' 
                   src="/images/1bb852ce2525baee0611f60a5bc238cdcadb0805.png" alt="" />
                   <img className='absolute z-0 -bottom-8 scale-110 opacity-50' src="/images/Image.jpg.jpeg" alt="" />
                  <p className='w-27 z-1 m-3 h-10 roboto-condensed-regular text-[15px] flex justify-center items-center bg-[#F4D88E] rounded-sm'>Vision</p>
                  <p className='text-sm z-1  text-center'>To consistently deliver value-driven, transparently managed real estate projects that facilitate wealth creation and fulfill the dream of property ownership for every client.</p>
                </div>
            </div>
        </div>

        {/* properties */}
        <div className='w-full md:pb-0 pb-5 bg-[#F7F7F7] md:mt-20 mb-10 overflow-hidden
         flex flex-col  md:items-center md:rounded-xl border-2 border-[#F38831]
         md:rounded-tr-[320px] rounded-tr-[320px]'>
            <p className='md:pt-12 pt-20 pb-10 md:w-full w-80 roboto-condensed-bold md:text-center text-2xl px-5'>
                <span className='text-[#F38831]'>The Skyline Process:</span> Transparency In Action</p>
            <p className='px-5 roboto-condensed-semibold text-[16px]'>
                Our systematic approach guarantees excellence and peace of mind at every stage, providing the security our clients deserve:</p>

            <div className='flex md:flex-row items-center flex-wrap p-5 md:pb-15 flex-col pt-8 gap-3'>
                <Properties_2 
                title={"Strategic Acquisition"}
                img={"/images/Layer_1_0.svg"}
                content={" Rigorous evaluation and due diligence on locations with high potential for infrastructure development and capital appreciation. We invest only where the future is growing."}/>
                <Properties_2 
                title={"RERA-First Planning"}
                content={": Detailed layout design and securing all RERA and government approvals with zero compromise on legal sanctity. Your investment safety is non-negotiable."}
                img={"/images/Frame.svg"}/>
                <Properties_2 
                title={"Development Excellence"}
                img={"/images/Layer_1-1.svg"}
                content={" Implementing superior quality standards in ground infrastructure, including robust roads, effective drainage, and essential utilities, guaranteeing the long-term reliability and livability of your property."}
                />
                <Properties_2 
                title={"Seamless Handover"}
                img={"/images/Layer_1-2.svg"}
                content={" Providing clear titles, smooth transfer processes, and comprehensive sales support that extends beyond the point of registration, ensuring a hassle-free ownership experience."}/>
            </div>
        </div>

        <Enquiry />
        <Footer />
    </div>
  )
}

export default About
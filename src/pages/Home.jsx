import React from 'react'
import NavBar from '../components/NavBar'
import Card from '../components/Card'
import Properties from '../components/Properties'
import Enquiry from '../components/Enquiry'
import Footer from '../components/Footer'
import { projects } from '../data/projects'
import { Link } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'

const Home = () => {

    const navigate = useNavigate();
  return (
    <div>
        <NavBar />

        {/* hero */}
        <div>
            <img className='md:block hidden' src="/images/c48a3ad9d64b013352623b454edafb1ac8ac65d1.png" alt="Hero" />
            <img className='md:hidden block' src="/images/5ea0a367f2e963ee8cc9fcbfdb1d5f01f1fb4406.png" alt="" />
        </div>

        <div className='w-full pt-14 flex flex-col items-center'>
            <p className='roboto-condensed-bold text-center px-10 text-2xl'>
                <span className='text-[#F38831]'>Your Journey</span> to Smart Real Estate Starts Here
            </p>
            <p className='roboto-condensed-regular text-[16px] pt-10 md:px-15 px-10 text-center'
            >At Skyline Properties, we go beyond traditional development. We are asset creators who see every piece of land as a canvas for a future legacy. We are committed to building projects that are not only beautiful but also financially sound. This ensures you enjoy immediate quality and see strong long-term value. Our foundation is built on transparency and deep expertise.</p>
        </div>

        {/* Projects */}

            <p className='py-12 md:pt-15 roboto-condensed-bold text-center text-[24px]'><span className='text-[#F38831]'>Featured</span> Developments</p>
            <div className='flex md:flex-row items-center justify-center flex-col gap-10'>
                {projects.map((project,index)=>(
                <div
                className='cursor-pointer'
                key={index} onClick={()=> navigate(`/projects/${project.slug}`)}>
                <Card
                src={project.card.img}
                title={project.card.title}
                location={project.card.location}
                type={project.card.type}
                price={project.card.price}/>
                </div>
                
                ))}
            </div>

        {/* Properties */}

        <div className='w-full md:pt-20 pt-12 gap-4 flex flex-col  items-center'>
            <p className='md:pb-10  roboto-condensed-bold text-[24px]'>Why Choose <span className='text-[#F38831]'>Skyline?</span></p>
            <div className='md:flex md:flex-row flex-wrap justify-center'>
                <Properties 
                img={"/images/object01.svg"}
                title={"Financial Foresight"}
                content={"We select sites based on rigorous research into future growth patterns, ensuring our properties are positioned for maximum asset appreciation."}/>
                <Properties 
                img={"/images/line.svg"}
                title={"Unwavering Compliance"}
                content={"Every development is fully RERA-compliant with clear, verified titles. We eliminate uncertainty and ensure absolute legal safety."}/>
                <Properties 
                img={"/images/_x31__px.svg"}
                title={"Quality Infrastructure"}
                content={"We invest in superior development standards—from main road access to robust utility connections—guaranteeing the long-term reliability and livability of your property."}/>    
            </div>
        </div>

        <Enquiry />
        <Footer />
    </div>
  )
}

export default Home
import React from 'react'
import NavBar from '../components/NavBar'
import Footer from '../components/Footer'
import Enquiry from '../components/Enquiry'
import Card from '../components/Card'
import { Link } from 'react-router-dom'
import { projects } from '../data/projects'
import { useNavigate } from 'react-router-dom'

const Projects = () => {
    const navigate = useNavigate()
  return (
    <div>
        <NavBar />

        <div className='px-5 w-full h-82 bg-[#10133C] flex justify-center items-center'>
            <p className='text-[32px] text-[#E4C37A] roboto-condensed-bold '>Handpicked Investments. Uncompromised Quality.</p>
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
        
        <Enquiry />
        <Footer />
    </div>
  )
}

export default Projects
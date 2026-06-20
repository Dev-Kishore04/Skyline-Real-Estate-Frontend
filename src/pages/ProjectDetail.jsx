import React, { useState } from 'react'
import NavBar from '../components/NavBar'
import Gallery from '../components/Gallery'
import { useParams } from 'react-router-dom'
import { projects } from '../data/projects'
import Enquiry from '../components/Enquiry'
import Footer from '../components/Footer'

const ProjectDetail = () => {

    const {slug} = useParams()
    const project = projects.find(p => p.slug === slug)
    if(!project){
        return <h1>Project Not Found</h1>
    }

    const [isActive, setisActive] = useState(null)

    
  return (
    <div>
        <NavBar />

        <img src={project.hero.img} alt="" />
        <div className='w-full pt-14 flex flex-col items-center md:pb-15'>
            <p className='roboto-condensed-bold text-center px-10 text-2xl'>
                <span className='text-[#F38831]'>{project.hero.highlight}</span>{project.hero.title}
            </p>
            <p className='roboto-condensed-regular text-[16px] pt-10 md:px-20 px-10 text-center'
            >{project.hero.para}</p>
        </div>

        <div className='flex md:flex-row flex-col items-center md:px-40 md:py-10 py-15'>
            <div className='md:w-107 w-80 h-65 md:h-89 border-2 relative border-[#F38831] rounded-3xl'>
                <img className='w-full h-full object-cover absolute -top-4 -left-4 rounded-3xl'
                 src={project.why.img} alt="image" />
            </div>
            <div className='md:w-148'>
                <p className='roboto-condensed-bold p-10 text-2xl'>
                <span className='text-[#F38831]'>Why </span>{project.why.title}?
                </p>
                <ol className='flex px-15 flex-col gap-5 list-decimal list-outside text-[15px] roboto-condensed-regular'>
                    {project.why.para.map((list)=>(
                        <li key={list}>{list}</li>
                    ))}
                </ol>
            </div>
        </div>

        <div className='flex flex-col h-110 md:h-fit overflow-y-auto lg:overflow-hidden shadow-[0px_0px_10px_rgba(0,0,0,0.50)] items-center py-15 px-10 m-5 gap-5 md:m-10 md:mx-30 border-2 rounded-2xl border-[#F38831]'>
            <p className='roboto-condensed-bold text-2xl'>
                <span className='text-[#F38831]'>Key</span> Features
            </p>
            <div className="grid md:grid-cols-2 grid-cols-1 gap-x-20 gap-3 lg:px-45 md:px-10 px-8 pt-8 ">
                {project.keyFeatures.map(({title,img},index)=>(
                    <div key={index}
              className="flex items-center md:w-70 lg:w-full  gap-2 border-b border-[#F38831] py-2">
                        <img className='w-7.5 h-7.5' src={img} alt="logo" />
                        <p key={title} >
                        
                        {title}</p>
                    </div>
                
                ))}
            </div>
        </div>

        <Gallery
        interior={project.Gallery.interior}
        exterior={project.Gallery.exterior}
        stillProgress={project.Gallery.stillProgress} />

        <div onClick={()=>setisActive(null)} className='w-full pt-14 flex flex-col items-center md:pb-15'>
            <p className='roboto-condensed-bold text-center text-2xl'>
                <span className='text-[#F38831]'>{project.map.highlight}</span>{project.map.title}
            </p>
            <p className='roboto-condensed-regular text-[16px] pt-5 md:px-20 px-10 text-center'
            >{project.map.para}</p>
            
            <div className="w-full flex md:flex-row items-center flex-col gap-6 mt-5 bg-gray-100 md:p-15 p-8">

            {/* MAP */}
            <div className="md:w-[60%] w-full h-98">
                <iframe
                src={project.map.src}
                className="w-full h-full rounded-md border-0"
                loading="lazy"
                allowFullScreen
                ></iframe>
            </div>

            {/* LOCATION LIST */}
            <div className="md:w-[40%] w-full flex flex-col gap-4">
                {project.map.places.map((item, index) => (
                <div
                    key={index}
                    className={`flex flex-col border-2 h-20 transition-all overflow-y-hidden duration-400 ease-in-out border-black px-5 py-4 bg-white
                        ${isActive === index && "md:h-40 h-60 overflow-y-scroll"}`}
                        onClick={(e)=>{
                            e.stopPropagation();
                            setisActive(isActive === index ? null : index)
                        }
                    }
                >
                    <div className='flex justify-between'>
                        <div className="flex items-center h-10 gap-4 text-lg">
                        <span className="text-xl"><img src={item.icon} alt="" /></span>
                        <p>{item.name}</p>
                        </div>

                        <div className="text-xl">+</div>
                    </div>
                    
                    {/* {isActive === index && ( */}
                    <div className={`opacity-0 transition-opacity duration-700
                        ${isActive === index && "opacity-100"}`}>
                        <ul className='list-disc px-5 pt-3'>
                            {item.items.map((place,i)=>(
                                <li key={i}>{place}</li>
                            ))}
                        </ul>
                    </div>
                        
                    {/* )} */}
                    
                </div>
                ))}
            </div>
            </div>
        </div>

        <Enquiry />
        <Footer />

    </div>
  )
}

export default ProjectDetail
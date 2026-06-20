import React, { useState } from 'react'

const Gallery = ({interior,exterior,stillProgress}) => {



  const [images, setimage] = useState(interior)

  const [current, setCurrent] = useState(0)

  const prev =()=>{
    setCurrent((prev)=>
        prev === 0 ? images.length - 1 : prev - 1 )
  }

  const next =()=>{
    setCurrent((prev)=>
        prev === images.length-1 ? 0 : prev + 1 )
  }

  return (
    <div>
        <div className="pt-15 text-center">
            <p className='roboto-condensed-bold text-2xl'>
                <span className='text-[#F38831]'>Our</span> Gallery
            </p>

        <div className="md:p-10 py-10 p-5 md:pl-20 flex justify-center md:text-lg text-sm roboto-condensed-regular  md:gap-10">

            {/* <!-- Interior --> */}
            <label className="cursor-pointer"
            onClick={()=>setimage(interior)}>
            <input type="radio" name="gallery" className="hidden peer" />
            <span className="px-5 py-3 rounded 
                        peer-checked:border
                        peer-checked:border-[#F38831]">
                Interior
            </span>
            </label>

            {/* <!-- Exterior --> */}
            <label className="cursor-pointer"
            onClick={()=>setimage(exterior)}>
            <input type="radio" name="gallery" className="hidden peer"/>
            <span className="px-5 py-3 peer-checked:border rounded 
                        peer-checked:border-[#F38831]">
                Exterior
            </span>
            </label>

            {/* <!-- Site Progress --> */}
            <label className="cursor-pointer"
            onClick={()=>setimage(stillProgress)}>
            <input type="radio" name="gallery" className="hidden peer"/>
            <span className="px-5 py-3 peer-checked:border rounded 
                        peer-checked:border-[#F38831]">
                Site Progress
            </span>
            </label>
        </div>
        
        {/* carousel */}
        <div className='relative w-full overflow-hidden md:h-171 h-100 bg-[url(/images/gallery-bg.jpg)] bg-cover'>
            <div className='absolute inset-0 w-full bg-white/70 h-171'></div>
            
            <div className='absolute w-8 flex justify-center items-center h-8 bg-white z-10 rounded-full md:left-30 left-5 top-45 md:top-75'>
                <button 
                onClick={prev}
                className=' w-5 h-5 md:w-10 md:h-10  -scale-x-100 cursor-pointer '>
                <img src="/images/Button - Previous slide.svg" alt="" />
            </button>
            </div>
            
            <div className='absolute w-8 flex justify-center items-center h-8 bg-white z-10 rounded-full md:right-30 right-5 top-45 md:top-75'>
                <button 
                onClick={next}
                className=' w-5 h-5 md:w-10 md:h-10 cursor-pointer '>
                <img src="/images/Button - Next slide.svg" alt="" />
            </button>
            </div>
            
            
            {/* viewport */}
            <div className='relative w-full h-full z-1 flex justify-center items-center'>
                <div className='relative  overflow-hidden   max-w-200 p-5 z-1'>

                {/* track */}
                <div className='flex items-center transition-transform ease-in-out duration-700'
                style={{transform: `translateX(-${current * 100}%)`}}>
                    {images.map((img,index)=>{
                        const isActive = index === current;

                        return (
                            <div
                            key={index}
                            className='w-full  flex justify-center shrink-0'
                            >
                                <img 
                                className={`
                                    transition-all duration-700 object-cover
                                    ${
                                        isActive
                                        ? "w-[70vw] md:w-200  h-52.5 md:h-120 opacity-100 scale-100"
                                        : "w-[70vw] md:w-150 h-52.5 md:h-120 opacity-40 scale-90"
                                    }`}
                                src={img} alt="" />
                            </div>
                        )

                    })}

                </div>
            </div>
            </div>
            

        </div>

        </div>
    </div>
  )
}

export default Gallery
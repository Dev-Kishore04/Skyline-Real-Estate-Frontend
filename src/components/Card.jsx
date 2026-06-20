import React from 'react'

const Card = ({src,title,location,type,price}) => {
  return (
    <div className='md:w-93 w-80 relative md:h-138 h-120 flex flex-col gap-4 shadow-[6px_6px_15px_rgba(0,0,0,0.50)] overflow-hidden pb-5 rounded-3xl'>
        <img className='w-full h-95 object-cover rounded-t-3xl' 
        src={src} alt="" />
        <img className='absolute -bottom-6 opacity-25' src="/images/Image.jpg.jpeg" alt="" />
        <p className='w-full bg-black/60 text-white pl-2 text-2xl roboto-condensed-regular absolute bottom-46'>{title}</p>
        <p className='text-sm roboto-condensed-reguler flex z-1 flex-row items-center gap-5 pl-5'>
            <img className='w-5' src="/images/location.png" alt="location" />{location}</p>
        <p className='text-sm flex z-1 roboto-condensed-reguler flex-row items-center gap-5 pl-5'>
            <img className='w-5' src="/images/villa.png" alt="villa" />{type}</p>
        <p className='text-sm flex roboto-condensed-reguler z-1 flex-row items-center gap-5 pl-5'>
            <img className='w-5' src="/images/rupees.png" alt="ruppee" />Rs. {price}* Onwards</p>
        <div className='flex flex-row z-1 gap-2'>
            <p className='flex roboto-condensed-regular cursor-pointer text-gray-600 items-center flex-row gap-4 px-5'>
                <img className='w-4 h-4' src="/images/right.png" alt="" />
            Know More</p>
            <a href='/Broucher.pdf' download 
            onClick={(e)=>e.stopPropagation()}
            className='flex border-l-2 cursor-pointer roboto-condensed-regular text-gray-600 border-[#F38831]  items-center flex-row gap-1 md:gap-4 pl-4'>
            <img className='w-4 h-4' src="/images/downward.png" alt="" />
            Download Brochure</a>
        </div>
    </div>
  )
}

export default Card
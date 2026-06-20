import React from 'react'

const Properties_2 = ({title,content,img}) => {
  return (
    <div className='border shadow-[0_0_10px_rgba(0,0,0,0.25)] items-center border-[#F38831] p-5 rounded-2xl w-75.5 h-47.5 flex flex-col '>
        <img className='w-12 h-12' src={img} alt="image" />
        <div className='flex flex-col items-center md:gap-3 gap-2'>
            <p className='roboto-condensed-bold text-[18px] text-[#F38831]'>{title}</p>
            <p className='text-[10px] uppercase text-[#222222] text-center leading-4.5 tracking-tight roboto-condensed-regular'>{content}</p>
        </div>
    </div>
  )
}

export default Properties_2
import React from 'react'

const Properties = ({title,content,img}) => {
  return (
    <div className='border m-3 mx-8 md:mx-2 items-center border-[#F38831] p-5 rounded-2xl w flex flex-col '>
        <img className='w-20 h-20' src={img} alt="image" />
        <div className='flex flex-col items-center md:gap-4 gap-2 md:w-91 md:h-30.5'>
            <p className='roboto-condensed-bold text-[24px] text-[#F38831]'>{title}</p>
            <p className='text-sm uppercase text-[#222222] text-center leading-6.5 tracking-tight roboto-condensed-regular'>{content}</p>
        </div>
    </div>
  )
}

export default Properties